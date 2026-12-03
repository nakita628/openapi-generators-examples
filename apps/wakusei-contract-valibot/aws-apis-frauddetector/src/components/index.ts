import * as v from 'valibot'

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const BatchCreateVariableErrorSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name.'))]),
      code: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The error code. '))]),
      message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error message.'))]),
    }),
  ),
  v.description('Provides the error of the batch create variable API.'),
)

export type BatchCreateVariableErrorSchema = v.InferOutput<typeof BatchCreateVariableErrorSchema>

export const BatchCreateVariableErrorListSchema = v.array(BatchCreateVariableErrorSchema)

export type BatchCreateVariableErrorListSchema = v.InferOutput<
  typeof BatchCreateVariableErrorListSchema
>

export const BatchCreateVariableResultSchema = v.partial(
  v.object({
    errors: v.intersect([
      BatchCreateVariableErrorListSchema,
      v.pipe(
        v.any(),
        v.description('Provides the errors for the <code>BatchCreateVariable</code> request.'),
      ),
    ]),
  }),
)

export type BatchCreateVariableResultSchema = v.InferOutput<typeof BatchCreateVariableResultSchema>

export const VariableEntrySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the variable.')),
      ]),
      dataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The data type of the variable.')),
      ]),
      dataSource: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The data source of the variable.')),
      ]),
      defaultValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default value of the variable.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the variable.')),
      ]),
      variableType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A variable in the list of variables for the batch create variable request.'),
)

export type VariableEntrySchema = v.InferOutput<typeof VariableEntrySchema>

export const VariableEntryListSchema = v.pipe(
  v.array(VariableEntrySchema),
  v.minLength(1),
  v.maxLength(25),
)

export type VariableEntryListSchema = v.InferOutput<typeof VariableEntryListSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('A tag key.'))]),
    value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('A value assigned to a tag key.')),
    ]),
  }),
  v.description('A key and value pair. '),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const BatchCreateVariableRequestSchema = v.object({
  variableEntries: v.intersect([
    VariableEntryListSchema,
    v.pipe(v.any(), v.description('The list of variables for the batch create variable request.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type BatchCreateVariableRequestSchema = v.InferOutput<
  typeof BatchCreateVariableRequestSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DataTypeSchema = v.picklist(['STRING', 'INTEGER', 'FLOAT', 'BOOLEAN'])

export type DataTypeSchema = v.InferOutput<typeof DataTypeSchema>

export const DataSourceSchema = v.picklist(['EVENT', 'MODEL_SCORE', 'EXTERNAL_MODEL_SCORE'])

export type DataSourceSchema = v.InferOutput<typeof DataSourceSchema>

export const TimeSchema = v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(30))

export type TimeSchema = v.InferOutput<typeof TimeSchema>

export const FraudDetectorArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn\:aws[a-z-]{0,15}\:frauddetector\:[a-z0-9-]{3,20}\:[0-9]{12}\:[^\s]{2,128}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type FraudDetectorArnSchema = v.InferOutput<typeof FraudDetectorArnSchema>

export const VariableSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the variable.')),
      ]),
      dataType: v.intersect([
        DataTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data type of the variable. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
          ),
        ),
      ]),
      dataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The data source of the variable.')),
      ]),
      defaultValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default value of the variable.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the variable. ')),
      ]),
      variableType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The variable type of the variable.</p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT </code> </p>',
          ),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time when variable was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time when the variable was created.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The ARN of the variable.')),
      ]),
    }),
  ),
  v.description('The variable.'),
)

export type VariableSchema = v.InferOutput<typeof VariableSchema>

export const VariableListSchema = v.array(VariableSchema)

export type VariableListSchema = v.InferOutput<typeof VariableListSchema>

export const BatchGetVariableErrorSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error name. '))]),
      code: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The error code. '))]),
      message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error message.'))]),
    }),
  ),
  v.description('Provides the error of the batch get variable API.'),
)

export type BatchGetVariableErrorSchema = v.InferOutput<typeof BatchGetVariableErrorSchema>

export const BatchGetVariableErrorListSchema = v.array(BatchGetVariableErrorSchema)

export type BatchGetVariableErrorListSchema = v.InferOutput<typeof BatchGetVariableErrorListSchema>

export const BatchGetVariableResultSchema = v.partial(
  v.object({
    variables: v.intersect([
      VariableListSchema,
      v.pipe(v.any(), v.description('The returned variables.')),
    ]),
    errors: v.intersect([
      BatchGetVariableErrorListSchema,
      v.pipe(v.any(), v.description('The errors from the request.')),
    ]),
  }),
)

export type BatchGetVariableResultSchema = v.InferOutput<typeof BatchGetVariableResultSchema>

export const NameListSchema = v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100))

export type NameListSchema = v.InferOutput<typeof NameListSchema>

export const BatchGetVariableRequestSchema = v.object({
  names: v.intersect([
    NameListSchema,
    v.pipe(v.any(), v.description('The list of variable names to get.')),
  ]),
})

export type BatchGetVariableRequestSchema = v.InferOutput<typeof BatchGetVariableRequestSchema>

export const CancelBatchImportJobResultSchema = v.partial(v.object({}))

export type CancelBatchImportJobResultSchema = v.InferOutput<
  typeof CancelBatchImportJobResultSchema
>

export const IdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type IdentifierSchema = v.InferOutput<typeof IdentifierSchema>

export const CancelBatchImportJobRequestSchema = v.object({
  jobId: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The ID of an in-progress batch import job to cancel. </p> <p>Amazon Fraud Detector will throw an error if the batch import job is in <code>FAILED</code>, <code>CANCELED</code>, or <code>COMPLETED</code> state.</p>',
      ),
    ),
  ]),
})

export type CancelBatchImportJobRequestSchema = v.InferOutput<
  typeof CancelBatchImportJobRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CancelBatchPredictionJobResultSchema = v.partial(v.object({}))

export type CancelBatchPredictionJobResultSchema = v.InferOutput<
  typeof CancelBatchPredictionJobResultSchema
>

export const CancelBatchPredictionJobRequestSchema = v.object({
  jobId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the batch prediction job to cancel.')),
  ]),
})

export type CancelBatchPredictionJobRequestSchema = v.InferOutput<
  typeof CancelBatchPredictionJobRequestSchema
>

export const CreateBatchImportJobResultSchema = v.partial(v.object({}))

export type CreateBatchImportJobResultSchema = v.InferOutput<
  typeof CreateBatchImportJobResultSchema
>

export const S3BucketLocationSchema = v.pipe(
  v.string(),
  v.regex(/^s3:\/\/(.+)$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type S3BucketLocationSchema = v.InferOutput<typeof S3BucketLocationSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn\:aws[a-z-]{0,15}\:iam\:\:[0-9]{12}\:role\/[^\s]{2,64}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type IamRoleArnSchema = v.InferOutput<typeof IamRoleArnSchema>

export const CreateBatchImportJobRequestSchema = v.object({
  jobId: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the batch import job. The ID cannot be of a past job, unless the job exists in <code>CREATE_FAILED</code> state.',
      ),
    ),
  ]),
  inputPath: v.intersect([
    S3BucketLocationSchema,
    v.pipe(
      v.any(),
      v.description('The URI that points to the Amazon S3 location of your data file.'),
    ),
  ]),
  outputPath: v.intersect([
    S3BucketLocationSchema,
    v.pipe(
      v.any(),
      v.description('The URI that points to the Amazon S3 location for storing your results. '),
    ),
  ]),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the event type.')),
  ]),
  iamRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the IAM role created for Amazon S3 bucket that holds your data file.</p> <p>The IAM role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of key-value pairs associated with this request. '),
      ),
    ]),
  ),
})

export type CreateBatchImportJobRequestSchema = v.InferOutput<
  typeof CreateBatchImportJobRequestSchema
>

export const CreateBatchPredictionJobResultSchema = v.partial(v.object({}))

export type CreateBatchPredictionJobResultSchema = v.InferOutput<
  typeof CreateBatchPredictionJobResultSchema
>

export const WholeNumberVersionStringSchema = v.pipe(
  v.string(),
  v.regex(/^([1-9][0-9]*)$/),
  v.minCodePoints(1),
  v.maxCodePoints(5),
)

export type WholeNumberVersionStringSchema = v.InferOutput<typeof WholeNumberVersionStringSchema>

export const CreateBatchPredictionJobRequestSchema = v.object({
  jobId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the batch prediction job.')),
  ]),
  inputPath: v.intersect([
    S3BucketLocationSchema,
    v.pipe(v.any(), v.description('The Amazon S3 location of your training file.')),
  ]),
  outputPath: v.intersect([
    S3BucketLocationSchema,
    v.pipe(v.any(), v.description('The Amazon S3 location of your output file.')),
  ]),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the event type.')),
  ]),
  detectorName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the detector.')),
  ]),
  detectorVersion: v.optional(
    v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description('The detector version.')),
    ]),
  ),
  iamRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the IAM role to use for this job request.</p> <p>The IAM Role must have read permissions to your input S3 bucket and write permissions to your output S3 bucket. For more information about bucket permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html">User policy examples</a> in the <i>Amazon S3 User Guide</i>.</p>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type CreateBatchPredictionJobRequestSchema = v.InferOutput<
  typeof CreateBatchPredictionJobRequestSchema
>

export const DetectorVersionStatusSchema = v.picklist(['DRAFT', 'ACTIVE', 'INACTIVE'])

export type DetectorVersionStatusSchema = v.InferOutput<typeof DetectorVersionStatusSchema>

export const CreateDetectorVersionResultSchema = v.partial(
  v.object({
    detectorId: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description("The ID for the created version's parent detector.")),
    ]),
    detectorVersionId: v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description('The ID for the created detector. ')),
    ]),
    status: v.intersect([
      DetectorVersionStatusSchema,
      v.pipe(v.any(), v.description('The status of the detector version.')),
    ]),
  }),
)

export type CreateDetectorVersionResultSchema = v.InferOutput<
  typeof CreateDetectorVersionResultSchema
>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const ListOfStringsSchema = v.array(StringSchema)

export type ListOfStringsSchema = v.InferOutput<typeof ListOfStringsSchema>

export const RuleSchema = v.pipe(
  v.object({
    detectorId: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The detector for which the rule is associated.')),
    ]),
    ruleId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The rule ID.'))]),
    ruleVersion: v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description('The rule version.')),
    ]),
  }),
  v.description('A rule.'),
)

export type RuleSchema = v.InferOutput<typeof RuleSchema>

export const RuleListSchema = v.array(RuleSchema)

export type RuleListSchema = v.InferOutput<typeof RuleListSchema>

export const ModelIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ModelIdentifierSchema = v.InferOutput<typeof ModelIdentifierSchema>

export const ModelTypeEnumSchema = v.picklist([
  'ONLINE_FRAUD_INSIGHTS',
  'TRANSACTION_FRAUD_INSIGHTS',
  'ACCOUNT_TAKEOVER_INSIGHTS',
])

export type ModelTypeEnumSchema = v.InferOutput<typeof ModelTypeEnumSchema>

export const FloatVersionStringSchema = v.pipe(
  v.string(),
  v.regex(/^[1-9][0-9]{0,3}\.[0-9]{1,2}$/),
  v.minCodePoints(3),
  v.maxCodePoints(7),
)

export type FloatVersionStringSchema = v.InferOutput<typeof FloatVersionStringSchema>

export const ModelVersionSchema = v.pipe(
  v.object({
    modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
    modelType: v.intersect([
      ModelTypeEnumSchema,
      v.pipe(v.any(), v.description('The model type.')),
    ]),
    modelVersionNumber: v.intersect([
      FloatVersionStringSchema,
      v.pipe(v.any(), v.description('The model version number.')),
    ]),
    arn: v.optional(
      v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The model version ARN.')),
      ]),
    ),
  }),
  v.description('The model version.'),
)

export type ModelVersionSchema = v.InferOutput<typeof ModelVersionSchema>

export const ListOfModelVersionsSchema = v.array(ModelVersionSchema)

export type ListOfModelVersionsSchema = v.InferOutput<typeof ListOfModelVersionsSchema>

export const RuleExecutionModeSchema = v.picklist(['ALL_MATCHED', 'FIRST_MATCHED'])

export type RuleExecutionModeSchema = v.InferOutput<typeof RuleExecutionModeSchema>

export const CreateDetectorVersionRequestSchema = v.object({
  detectorId: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the detector under which you want to create a new version.'),
    ),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the detector version.')),
    ]),
  ),
  externalModelEndpoints: v.optional(
    v.intersect([
      ListOfStringsSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Sagemaker model endpoints to include in the detector version.'),
      ),
    ]),
  ),
  rules: v.intersect([
    RuleListSchema,
    v.pipe(v.any(), v.description('The rules to include in the detector version.')),
  ]),
  modelVersions: v.optional(
    v.intersect([
      ListOfModelVersionsSchema,
      v.pipe(v.any(), v.description('The model versions to include in the detector version.')),
    ]),
  ),
  ruleExecutionMode: v.optional(
    v.intersect([
      RuleExecutionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The rule execution mode for the rules included in the detector version.</p> <p>You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. </p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type CreateDetectorVersionRequestSchema = v.InferOutput<
  typeof CreateDetectorVersionRequestSchema
>

export const CreateListResultSchema = v.partial(v.object({}))

export type CreateListResultSchema = v.InferOutput<typeof CreateListResultSchema>

export const NoDashIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type NoDashIdentifierSchema = v.InferOutput<typeof NoDashIdentifierSchema>

export const ElementsSchema = v.pipe(
  v.string(),
  v.regex(/^\S+( +\S+)*$/),
  v.minCodePoints(1),
  v.maxCodePoints(320),
)

export type ElementsSchema = v.InferOutput<typeof ElementsSchema>

export const ElementsListSchema = v.pipe(
  v.array(ElementsSchema),
  v.minLength(0),
  v.maxLength(100000),
)

export type ElementsListSchema = v.InferOutput<typeof ElementsListSchema>

export const VariableTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z_]{1,64}$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type VariableTypeSchema = v.InferOutput<typeof VariableTypeSchema>

export const CreateListRequestSchema = v.object({
  name: v.intersect([
    NoDashIdentifierSchema,
    v.pipe(v.any(), v.description(' The name of the list. ')),
  ]),
  elements: v.optional(
    v.intersect([
      ElementsListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The names of the elements, if providing. You can also create an empty list and add elements later using the <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_Updatelist.html">UpdateList</a> API. ',
        ),
      ),
    ]),
  ),
  variableType: v.optional(
    v.intersect([
      VariableTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The variable type of the list. You can only assign the variable type with String data type. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. ',
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description(' The description of the list. ')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description(' A collection of the key and value pairs. ')),
    ]),
  ),
})

export type CreateListRequestSchema = v.InferOutput<typeof CreateListRequestSchema>

export const CreateModelResultSchema = v.partial(v.object({}))

export type CreateModelResultSchema = v.InferOutput<typeof CreateModelResultSchema>

export const CreateModelRequestSchema = v.object({
  modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
  modelType: v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type. '))]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The model description. '))]),
  ),
  eventTypeName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the event type.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type CreateModelRequestSchema = v.InferOutput<typeof CreateModelRequestSchema>

export const CreateModelVersionResultSchema = v.partial(
  v.object({
    modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
    modelType: v.intersect([
      ModelTypeEnumSchema,
      v.pipe(v.any(), v.description('The model type.')),
    ]),
    modelVersionNumber: v.intersect([
      FloatVersionStringSchema,
      v.pipe(v.any(), v.description('The model version number of the model version created.')),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The model version status. ')),
    ]),
  }),
)

export type CreateModelVersionResultSchema = v.InferOutput<typeof CreateModelVersionResultSchema>

export const TrainingDataSourceEnumSchema = v.picklist(['EXTERNAL_EVENTS', 'INGESTED_EVENTS'])

export type TrainingDataSourceEnumSchema = v.InferOutput<typeof TrainingDataSourceEnumSchema>

export const LabelMapperSchema = v.record(v.string(), ListOfStringsSchema)

export type LabelMapperSchema = v.InferOutput<typeof LabelMapperSchema>

export const UnlabeledEventsTreatmentSchema = v.picklist(['IGNORE', 'FRAUD', 'LEGIT', 'AUTO'])

export type UnlabeledEventsTreatmentSchema = v.InferOutput<typeof UnlabeledEventsTreatmentSchema>

export const LabelSchemaSchema = v.pipe(
  v.partial(
    v.object({
      labelMapper: v.intersect([
        LabelMapperSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label mapper maps the Amazon Fraud Detector supported model classification labels (<code>FRAUD</code>, <code>LEGIT</code>) to the appropriate event type labels. For example, if "<code>FRAUD</code>" and "<code>LEGIT</code>" are Amazon Fraud Detector supported labels, this mapper could be: <code>{"FRAUD" =&gt; ["0"]</code>, <code>"LEGIT" =&gt; ["1"]}</code> or <code>{"FRAUD" =&gt; ["false"]</code>, <code>"LEGIT" =&gt; ["true"]}</code> or <code>{"FRAUD" =&gt; ["fraud", "abuse"]</code>, <code>"LEGIT" =&gt; ["legit", "safe"]}</code>. The value part of the mapper is a list, because you may have multiple label variants from your event type for a single Amazon Fraud Detector label. ',
          ),
        ),
      ]),
      unlabeledEventsTreatment: v.intersect([
        UnlabeledEventsTreatmentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action to take for unlabeled events.</p> <ul> <li> <p>Use <code>IGNORE</code> if you want the unlabeled events to be ignored. This is recommended when the majority of the events in the dataset are labeled.</p> </li> <li> <p>Use <code>FRAUD</code> if you want to categorize all unlabeled events as “Fraud”. This is recommended when most of the events in your dataset are fraudulent.</p> </li> <li> <p>Use <code>LEGIT</code> f you want to categorize all unlabeled events as “Legit”. This is recommended when most of the events in your dataset are legitimate.</p> </li> <li> <p>Use <code>AUTO</code> if you want Amazon Fraud Detector to decide how to use the unlabeled data. This is recommended when there is significant unlabeled events in the dataset.</p> </li> </ul> <p>By default, Amazon Fraud Detector ignores the unlabeled data.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The label schema.'),
)

export type LabelSchemaSchema = v.InferOutput<typeof LabelSchemaSchema>

export const TrainingDataSchemaSchema = v.pipe(
  v.object({
    modelVariables: v.intersect([
      ListOfStringsSchema,
      v.pipe(v.any(), v.description('The training data schema variables.')),
    ]),
    labelSchema: v.optional(LabelSchemaSchema),
  }),
  v.description('The training data schema.'),
)

export type TrainingDataSchemaSchema = v.InferOutput<typeof TrainingDataSchemaSchema>

export const ExternalEventsDetailSchema = v.pipe(
  v.object({
    dataLocation: v.intersect([
      S3BucketLocationSchema,
      v.pipe(v.any(), v.description('The Amazon S3 bucket location for the data.')),
    ]),
    dataAccessRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that provides Amazon Fraud Detector access to the data location.',
        ),
      ),
    ]),
  }),
  v.description('Details for the external events data used for model version training.'),
)

export type ExternalEventsDetailSchema = v.InferOutput<typeof ExternalEventsDetailSchema>

export const IngestedEventsTimeWindowSchema = v.pipe(
  v.object({
    startTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('Timestamp of the first ingensted event.')),
    ]),
    endTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('Timestamp of the final ingested event.')),
    ]),
  }),
  v.description('The start and stop time of the ingested events.'),
)

export type IngestedEventsTimeWindowSchema = v.InferOutput<typeof IngestedEventsTimeWindowSchema>

export const IngestedEventsDetailSchema = v.pipe(
  v.object({
    ingestedEventsTimeWindow: v.intersect([
      IngestedEventsTimeWindowSchema,
      v.pipe(v.any(), v.description('The start and stop time of the ingested events.')),
    ]),
  }),
  v.description('The details of the ingested event.'),
)

export type IngestedEventsDetailSchema = v.InferOutput<typeof IngestedEventsDetailSchema>

export const CreateModelVersionRequestSchema = v.object({
  modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID. '))]),
  modelType: v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
  trainingDataSource: v.intersect([
    TrainingDataSourceEnumSchema,
    v.pipe(v.any(), v.description('The training data source location in Amazon S3. ')),
  ]),
  trainingDataSchema: v.intersect([
    TrainingDataSchemaSchema,
    v.pipe(v.any(), v.description('The training data schema.')),
  ]),
  externalEventsDetail: v.optional(
    v.intersect([
      ExternalEventsDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details of the external events data used for model version training. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
        ),
      ),
    ]),
  ),
  ingestedEventsDetail: v.optional(
    v.intersect([
      IngestedEventsDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'Details of the ingested events data used for model version training. Required if <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type CreateModelVersionRequestSchema = v.InferOutput<typeof CreateModelVersionRequestSchema>

export const CreateRuleResultSchema = v.partial(
  v.object({
    rule: v.intersect([RuleSchema, v.pipe(v.any(), v.description('The created rule.'))]),
  }),
)

export type CreateRuleResultSchema = v.InferOutput<typeof CreateRuleResultSchema>

export const RuleExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type RuleExpressionSchema = v.InferOutput<typeof RuleExpressionSchema>

export const LanguageSchema = v.literal('DETECTORPL')

export type LanguageSchema = v.InferOutput<typeof LanguageSchema>

export const NonEmptyListOfStringsSchema = v.pipe(v.array(StringSchema), v.minLength(1))

export type NonEmptyListOfStringsSchema = v.InferOutput<typeof NonEmptyListOfStringsSchema>

export const CreateRuleRequestSchema = v.object({
  ruleId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The rule ID.'))]),
  detectorId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description("The detector ID for the rule's parent detector.")),
  ]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The rule description.'))]),
  ),
  expression: v.intersect([
    RuleExpressionSchema,
    v.pipe(v.any(), v.description('The rule expression.')),
  ]),
  language: v.intersect([
    LanguageSchema,
    v.pipe(v.any(), v.description('The language of the rule.')),
  ]),
  outcomes: v.intersect([
    NonEmptyListOfStringsSchema,
    v.pipe(
      v.any(),
      v.description('The outcome or outcomes returned when the rule expression matches.'),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type CreateRuleRequestSchema = v.InferOutput<typeof CreateRuleRequestSchema>

export const CreateVariableResultSchema = v.partial(v.object({}))

export type CreateVariableResultSchema = v.InferOutput<typeof CreateVariableResultSchema>

export const CreateVariableRequestSchema = v.object({
  name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the variable.'))]),
  dataType: v.intersect([DataTypeSchema, v.pipe(v.any(), v.description('The data type.'))]),
  dataSource: v.intersect([
    DataSourceSchema,
    v.pipe(v.any(), v.description('The source of the data.')),
  ]),
  defaultValue: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The default value for the variable when no value is received.')),
  ]),
  description: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The description.'))]),
  ),
  variableType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>. </p> <p>Valid Values: <code>AUTH_CODE | AVS | BILLING_ADDRESS_L1 | BILLING_ADDRESS_L2 | BILLING_CITY | BILLING_COUNTRY | BILLING_NAME | BILLING_PHONE | BILLING_STATE | BILLING_ZIP | CARD_BIN | CATEGORICAL | CURRENCY_CODE | EMAIL_ADDRESS | FINGERPRINT | FRAUD_LABEL | FREE_FORM_TEXT | IP_ADDRESS | NUMERIC | ORDER_ID | PAYMENT_TYPE | PHONE_NUMBER | PRICE | PRODUCT_CATEGORY | SHIPPING_ADDRESS_L1 | SHIPPING_ADDRESS_L2 | SHIPPING_CITY | SHIPPING_COUNTRY | SHIPPING_NAME | SHIPPING_PHONE | SHIPPING_STATE | SHIPPING_ZIP | USERAGENT</code> </p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type CreateVariableRequestSchema = v.InferOutput<typeof CreateVariableRequestSchema>

export const DeleteBatchImportJobResultSchema = v.partial(v.object({}))

export type DeleteBatchImportJobResultSchema = v.InferOutput<
  typeof DeleteBatchImportJobResultSchema
>

export const DeleteBatchImportJobRequestSchema = v.object({
  jobId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the batch import job to delete. ')),
  ]),
})

export type DeleteBatchImportJobRequestSchema = v.InferOutput<
  typeof DeleteBatchImportJobRequestSchema
>

export const DeleteBatchPredictionJobResultSchema = v.partial(v.object({}))

export type DeleteBatchPredictionJobResultSchema = v.InferOutput<
  typeof DeleteBatchPredictionJobResultSchema
>

export const DeleteBatchPredictionJobRequestSchema = v.object({
  jobId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the batch prediction job to delete.')),
  ]),
})

export type DeleteBatchPredictionJobRequestSchema = v.InferOutput<
  typeof DeleteBatchPredictionJobRequestSchema
>

export const DeleteDetectorResultSchema = v.partial(v.object({}))

export type DeleteDetectorResultSchema = v.InferOutput<typeof DeleteDetectorResultSchema>

export const DeleteDetectorRequestSchema = v.object({
  detectorId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the detector to delete.')),
  ]),
})

export type DeleteDetectorRequestSchema = v.InferOutput<typeof DeleteDetectorRequestSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const DeleteDetectorVersionResultSchema = v.partial(v.object({}))

export type DeleteDetectorVersionResultSchema = v.InferOutput<
  typeof DeleteDetectorVersionResultSchema
>

export const DeleteDetectorVersionRequestSchema = v.object({
  detectorId: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the parent detector for the detector version to delete.'),
    ),
  ]),
  detectorVersionId: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description('The ID of the detector version to delete.')),
  ]),
})

export type DeleteDetectorVersionRequestSchema = v.InferOutput<
  typeof DeleteDetectorVersionRequestSchema
>

export const DeleteEntityTypeResultSchema = v.partial(v.object({}))

export type DeleteEntityTypeResultSchema = v.InferOutput<typeof DeleteEntityTypeResultSchema>

export const DeleteEntityTypeRequestSchema = v.object({
  name: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the entity type to delete.')),
  ]),
})

export type DeleteEntityTypeRequestSchema = v.InferOutput<typeof DeleteEntityTypeRequestSchema>

export const DeleteEventResultSchema = v.partial(v.object({}))

export type DeleteEventResultSchema = v.InferOutput<typeof DeleteEventResultSchema>

export const DeleteAuditHistorySchema = v.boolean()

export type DeleteAuditHistorySchema = v.InferOutput<typeof DeleteAuditHistorySchema>

export const DeleteEventRequestSchema = v.object({
  eventId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the event to delete.')),
  ]),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the event type.')),
  ]),
  deleteAuditHistory: v.optional(
    v.intersect([
      DeleteAuditHistorySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether or not to delete any predictions associated with the event.',
        ),
      ),
    ]),
  ),
})

export type DeleteEventRequestSchema = v.InferOutput<typeof DeleteEventRequestSchema>

export const DeleteEventTypeResultSchema = v.partial(v.object({}))

export type DeleteEventTypeResultSchema = v.InferOutput<typeof DeleteEventTypeResultSchema>

export const DeleteEventTypeRequestSchema = v.object({
  name: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the event type to delete.')),
  ]),
})

export type DeleteEventTypeRequestSchema = v.InferOutput<typeof DeleteEventTypeRequestSchema>

export const DeleteEventsByEventTypeResultSchema = v.partial(
  v.object({
    eventTypeName: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('Name of event type for which to delete the events.')),
    ]),
    eventsDeletionStatus: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the delete request.')),
    ]),
  }),
)

export type DeleteEventsByEventTypeResultSchema = v.InferOutput<
  typeof DeleteEventsByEventTypeResultSchema
>

export const DeleteEventsByEventTypeRequestSchema = v.object({
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the event type.')),
  ]),
})

export type DeleteEventsByEventTypeRequestSchema = v.InferOutput<
  typeof DeleteEventsByEventTypeRequestSchema
>

export const DeleteExternalModelResultSchema = v.partial(v.object({}))

export type DeleteExternalModelResultSchema = v.InferOutput<typeof DeleteExternalModelResultSchema>

export const SageMakerEndpointIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type SageMakerEndpointIdentifierSchema = v.InferOutput<
  typeof SageMakerEndpointIdentifierSchema
>

export const DeleteExternalModelRequestSchema = v.object({
  modelEndpoint: v.intersect([
    SageMakerEndpointIdentifierSchema,
    v.pipe(v.any(), v.description('The endpoint of the Amazon Sagemaker model to delete.')),
  ]),
})

export type DeleteExternalModelRequestSchema = v.InferOutput<
  typeof DeleteExternalModelRequestSchema
>

export const DeleteLabelResultSchema = v.partial(v.object({}))

export type DeleteLabelResultSchema = v.InferOutput<typeof DeleteLabelResultSchema>

export const DeleteLabelRequestSchema = v.object({
  name: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the label to delete.')),
  ]),
})

export type DeleteLabelRequestSchema = v.InferOutput<typeof DeleteLabelRequestSchema>

export const DeleteListResultSchema = v.partial(v.object({}))

export type DeleteListResultSchema = v.InferOutput<typeof DeleteListResultSchema>

export const DeleteListRequestSchema = v.object({
  name: v.intersect([
    NoDashIdentifierSchema,
    v.pipe(v.any(), v.description(' The name of the list to delete. ')),
  ]),
})

export type DeleteListRequestSchema = v.InferOutput<typeof DeleteListRequestSchema>

export const DeleteModelResultSchema = v.partial(v.object({}))

export type DeleteModelResultSchema = v.InferOutput<typeof DeleteModelResultSchema>

export const DeleteModelRequestSchema = v.object({
  modelId: v.intersect([
    ModelIdentifierSchema,
    v.pipe(v.any(), v.description('The model ID of the model to delete.')),
  ]),
  modelType: v.intersect([
    ModelTypeEnumSchema,
    v.pipe(v.any(), v.description('The model type of the model to delete.')),
  ]),
})

export type DeleteModelRequestSchema = v.InferOutput<typeof DeleteModelRequestSchema>

export const DeleteModelVersionResultSchema = v.partial(v.object({}))

export type DeleteModelVersionResultSchema = v.InferOutput<typeof DeleteModelVersionResultSchema>

export const DeleteModelVersionRequestSchema = v.object({
  modelId: v.intersect([
    ModelIdentifierSchema,
    v.pipe(v.any(), v.description('The model ID of the model version to delete.')),
  ]),
  modelType: v.intersect([
    ModelTypeEnumSchema,
    v.pipe(v.any(), v.description('The model type of the model version to delete.')),
  ]),
  modelVersionNumber: v.intersect([
    FloatVersionStringSchema,
    v.pipe(v.any(), v.description('The model version number of the model version to delete.')),
  ]),
})

export type DeleteModelVersionRequestSchema = v.InferOutput<typeof DeleteModelVersionRequestSchema>

export const DeleteOutcomeResultSchema = v.partial(v.object({}))

export type DeleteOutcomeResultSchema = v.InferOutput<typeof DeleteOutcomeResultSchema>

export const DeleteOutcomeRequestSchema = v.object({
  name: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the outcome to delete.')),
  ]),
})

export type DeleteOutcomeRequestSchema = v.InferOutput<typeof DeleteOutcomeRequestSchema>

export const DeleteRuleResultSchema = v.partial(v.object({}))

export type DeleteRuleResultSchema = v.InferOutput<typeof DeleteRuleResultSchema>

export const DeleteRuleRequestSchema = v.object({ rule: RuleSchema })

export type DeleteRuleRequestSchema = v.InferOutput<typeof DeleteRuleRequestSchema>

export const DeleteVariableResultSchema = v.partial(v.object({}))

export type DeleteVariableResultSchema = v.InferOutput<typeof DeleteVariableResultSchema>

export const DeleteVariableRequestSchema = v.object({
  name: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the variable to delete.')),
  ]),
})

export type DeleteVariableRequestSchema = v.InferOutput<typeof DeleteVariableRequestSchema>

export const DetectorVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      detectorVersionId: v.intersect([
        WholeNumberVersionStringSchema,
        v.pipe(v.any(), v.description('The detector version ID. ')),
      ]),
      status: v.intersect([
        DetectorVersionStatusSchema,
        v.pipe(v.any(), v.description('The detector version status. ')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The detector version description. ')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the detector version was last updated.')),
      ]),
    }),
  ),
  v.description('The summary of the detector version.'),
)

export type DetectorVersionSummarySchema = v.InferOutput<typeof DetectorVersionSummarySchema>

export const DetectorVersionSummaryListSchema = v.array(DetectorVersionSummarySchema)

export type DetectorVersionSummaryListSchema = v.InferOutput<
  typeof DetectorVersionSummaryListSchema
>

export const DescribeDetectorResultSchema = v.partial(
  v.object({
    detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
    detectorVersionSummaries: v.intersect([
      DetectorVersionSummaryListSchema,
      v.pipe(v.any(), v.description('The status and description for each detector version.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token to be used for subsequent requests.')),
    ]),
    arn: v.intersect([FraudDetectorArnSchema, v.pipe(v.any(), v.description('The detector ARN.'))]),
  }),
)

export type DescribeDetectorResultSchema = v.InferOutput<typeof DescribeDetectorResultSchema>

export const DetectorVersionMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1000),
  v.maxValue(2500),
)

export type DetectorVersionMaxResultsSchema = v.InferOutput<typeof DetectorVersionMaxResultsSchema>

export const DescribeDetectorRequestSchema = v.object({
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token from the previous response.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      DetectorVersionMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return for the request.')),
    ]),
  ),
})

export type DescribeDetectorRequestSchema = v.InferOutput<typeof DescribeDetectorRequestSchema>

export const FileValidationMessageSchema = v.pipe(
  v.partial(
    v.object({
      title: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message title.'))]),
      content: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message content.'))]),
      type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message type.'))]),
    }),
  ),
  v.description('The message details.'),
)

export type FileValidationMessageSchema = v.InferOutput<typeof FileValidationMessageSchema>

export const FileValidationMessageListSchema = v.array(FileValidationMessageSchema)

export type FileValidationMessageListSchema = v.InferOutput<typeof FileValidationMessageListSchema>

export const FieldValidationMessageSchema = v.pipe(
  v.partial(
    v.object({
      fieldName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The field name.'))]),
      identifier: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message ID.'))]),
      title: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message title.'))]),
      content: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message content.'))]),
      type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The message type.'))]),
    }),
  ),
  v.description('The message details.'),
)

export type FieldValidationMessageSchema = v.InferOutput<typeof FieldValidationMessageSchema>

export const FieldValidationMessageListSchema = v.array(FieldValidationMessageSchema)

export type FieldValidationMessageListSchema = v.InferOutput<
  typeof FieldValidationMessageListSchema
>

export const DataValidationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      fileLevelMessages: v.intersect([
        FileValidationMessageListSchema,
        v.pipe(
          v.any(),
          v.description('The file-specific model training data validation messages.'),
        ),
      ]),
      fieldLevelMessages: v.intersect([
        FieldValidationMessageListSchema,
        v.pipe(v.any(), v.description('The field-specific model training validation messages.')),
      ]),
    }),
  ),
  v.description('The model training data validation metrics.'),
)

export type DataValidationMetricsSchema = v.InferOutput<typeof DataValidationMetricsSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type FloatSchema = v.InferOutput<typeof FloatSchema>

export const MetricDataPointSchema = v.pipe(
  v.partial(
    v.object({
      fpr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud.',
          ),
        ),
      ]),
      precision: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent.',
          ),
        ),
      ]),
      tpr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate.',
          ),
        ),
      ]),
      threshold: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Model performance metrics data points.'),
)

export type MetricDataPointSchema = v.InferOutput<typeof MetricDataPointSchema>

export const MetricDataPointsListSchema = v.array(MetricDataPointSchema)

export type MetricDataPointsListSchema = v.InferOutput<typeof MetricDataPointsListSchema>

export const TrainingMetricsSchema = v.pipe(
  v.partial(
    v.object({
      auc: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The area under the curve. This summarizes true positive rate (TPR) and false positive rate (FPR) across all possible model score thresholds. A model with no predictive power has an AUC of 0.5, whereas a perfect model has a score of 1.0.',
          ),
        ),
      ]),
      metricDataPoints: v.intersect([
        MetricDataPointsListSchema,
        v.pipe(v.any(), v.description('The data points details.')),
      ]),
    }),
  ),
  v.description('The training metric details.'),
)

export type TrainingMetricsSchema = v.InferOutput<typeof TrainingMetricsSchema>

export const LogOddsMetricSchema = v.pipe(
  v.object({
    variableName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the variable.')),
    ]),
    variableType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of variable.')),
    ]),
    variableImportance: v.intersect([
      FloatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The relative importance of the variable. For more information, see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/model-variable-importance.html">Model variable importance</a>.',
        ),
      ),
    ]),
  }),
  v.description('The log odds metric details.'),
)

export type LogOddsMetricSchema = v.InferOutput<typeof LogOddsMetricSchema>

export const ListOfLogOddsMetricsSchema = v.array(LogOddsMetricSchema)

export type ListOfLogOddsMetricsSchema = v.InferOutput<typeof ListOfLogOddsMetricsSchema>

export const VariableImportanceMetricsSchema = v.pipe(
  v.partial(
    v.object({
      logOddsMetrics: v.intersect([
        ListOfLogOddsMetricsSchema,
        v.pipe(v.any(), v.description('List of variable metrics.')),
      ]),
    }),
  ),
  v.description('The variable importance metrics details.'),
)

export type VariableImportanceMetricsSchema = v.InferOutput<typeof VariableImportanceMetricsSchema>

export const TrainingResultSchema = v.pipe(
  v.partial(
    v.object({
      dataValidationMetrics: v.intersect([
        DataValidationMetricsSchema,
        v.pipe(v.any(), v.description('The validation metrics.')),
      ]),
      trainingMetrics: v.intersect([
        TrainingMetricsSchema,
        v.pipe(v.any(), v.description('The training metric details.')),
      ]),
      variableImportanceMetrics: v.intersect([
        VariableImportanceMetricsSchema,
        v.pipe(v.any(), v.description('The variable importance metrics.')),
      ]),
    }),
  ),
  v.description('The training result details.'),
)

export type TrainingResultSchema = v.InferOutput<typeof TrainingResultSchema>

export const OFIMetricDataPointSchema = v.pipe(
  v.partial(
    v.object({
      fpr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
          ),
        ),
      ]),
      precision: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
          ),
        ),
      ]),
      tpr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
          ),
        ),
      ]),
      threshold: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The Online Fraud Insights (OFI) model performance metrics data points. '),
)

export type OFIMetricDataPointSchema = v.InferOutput<typeof OFIMetricDataPointSchema>

export const OFIMetricDataPointsListSchema = v.array(OFIMetricDataPointSchema)

export type OFIMetricDataPointsListSchema = v.InferOutput<typeof OFIMetricDataPointsListSchema>

export const UncertaintyRangeSchema = v.pipe(
  v.object({
    lowerBoundValue: v.intersect([
      FloatSchema,
      v.pipe(v.any(), v.description(' The lower bound value of the area under curve (auc). ')),
    ]),
    upperBoundValue: v.intersect([
      FloatSchema,
      v.pipe(v.any(), v.description(' The lower bound value of the area under curve (auc). ')),
    ]),
  }),
  v.description(
    ' Range of area under curve (auc) expected from the model. A range greater than 0.1 indicates higher model uncertainity. A range is the difference between upper and lower bound of auc. ',
  ),
)

export type UncertaintyRangeSchema = v.InferOutput<typeof UncertaintyRangeSchema>

export const OFIModelPerformanceSchema = v.pipe(
  v.partial(
    v.object({
      auc: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
          ),
        ),
      ]),
      uncertaintyRange: v.intersect([
        UncertaintyRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the range of area under curve (auc) expected from the OFI model. A range greater than 0.1 indicates higher model uncertainity. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The Online Fraud Insights (OFI) model performance score. '),
)

export type OFIModelPerformanceSchema = v.InferOutput<typeof OFIModelPerformanceSchema>

export const OFITrainingMetricsValueSchema = v.pipe(
  v.partial(
    v.object({
      metricDataPoints: v.intersect([
        OFIMetricDataPointsListSchema,
        v.pipe(v.any(), v.description(" The model's performance metrics data points. ")),
      ]),
      modelPerformance: v.intersect([
        OFIModelPerformanceSchema,
        v.pipe(v.any(), v.description(" The model's overall performance score. ")),
      ]),
    }),
  ),
  v.description(' The Online Fraud Insights (OFI) model training metric details. '),
)

export type OFITrainingMetricsValueSchema = v.InferOutput<typeof OFITrainingMetricsValueSchema>

export const TFIMetricDataPointSchema = v.pipe(
  v.partial(
    v.object({
      fpr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The false positive rate. This is the percentage of total legitimate events that are incorrectly predicted as fraud. ',
          ),
        ),
      ]),
      precision: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The percentage of fraud events correctly predicted as fraudulent as compared to all events predicted as fraudulent. ',
          ),
        ),
      ]),
      tpr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The true positive rate. This is the percentage of total fraud the model detects. Also known as capture rate. ',
          ),
        ),
      ]),
      threshold: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The model threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The performance metrics data points for Transaction Fraud Insights (TFI) model. ',
  ),
)

export type TFIMetricDataPointSchema = v.InferOutput<typeof TFIMetricDataPointSchema>

export const TFIMetricDataPointsListSchema = v.array(TFIMetricDataPointSchema)

export type TFIMetricDataPointsListSchema = v.InferOutput<typeof TFIMetricDataPointsListSchema>

export const TFIModelPerformanceSchema = v.pipe(
  v.partial(
    v.object({
      auc: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The area under the curve (auc). This summarizes the total positive rate (tpr) and false positive rate (FPR) across all possible model score thresholds. ',
          ),
        ),
      ]),
      uncertaintyRange: v.intersect([
        UncertaintyRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the range of area under curve (auc) expected from the TFI model. A range greater than 0.1 indicates higher model uncertainity. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The Transaction Fraud Insights (TFI) model performance score. '),
)

export type TFIModelPerformanceSchema = v.InferOutput<typeof TFIModelPerformanceSchema>

export const TFITrainingMetricsValueSchema = v.pipe(
  v.partial(
    v.object({
      metricDataPoints: v.intersect([
        TFIMetricDataPointsListSchema,
        v.pipe(v.any(), v.description(" The model's performance metrics data points. ")),
      ]),
      modelPerformance: v.intersect([
        TFIModelPerformanceSchema,
        v.pipe(v.any(), v.description(' The model performance score. ')),
      ]),
    }),
  ),
  v.description(' The Transaction Fraud Insights (TFI) model training metric details. '),
)

export type TFITrainingMetricsValueSchema = v.InferOutput<typeof TFITrainingMetricsValueSchema>

export const ATIMetricDataPointSchema = v.pipe(
  v.partial(
    v.object({
      cr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The challenge rate. This indicates the percentage of login events that the model recommends to challenge such as one-time password, multi-factor authentication, and investigations. ',
          ),
        ),
      ]),
      adr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The anomaly discovery rate. This metric quantifies the percentage of anomalies that can be detected by the model at the selected score threshold. A lower score threshold increases the percentage of anomalies captured by the model, but would also require challenging a larger percentage of login events, leading to a higher customer friction. ',
          ),
        ),
      ]),
      threshold: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            " The model's threshold that specifies an acceptable fraud capture rate. For example, a threshold of 500 means any model score 500 or above is labeled as fraud. ",
          ),
        ),
      ]),
      atodr: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The account takeover discovery rate. This metric quantifies the percentage of account compromise events that can be detected by the model at the selected score threshold. This metric is only available if 50 or more entities with at-least one labeled account takeover event is present in the ingested dataset. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The Account Takeover Insights (ATI) model performance metrics data points. '),
)

export type ATIMetricDataPointSchema = v.InferOutput<typeof ATIMetricDataPointSchema>

export const ATIMetricDataPointsListSchema = v.array(ATIMetricDataPointSchema)

export type ATIMetricDataPointsListSchema = v.InferOutput<typeof ATIMetricDataPointsListSchema>

export const ATIModelPerformanceSchema = v.pipe(
  v.partial(
    v.object({
      asi: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The anomaly separation index (ASI) score. This metric summarizes the overall ability of the model to separate anomalous activities from the normal behavior. Depending on the business, a large fraction of these anomalous activities can be malicious and correspond to the account takeover attacks. A model with no separability power will have the lowest possible ASI score of 0.5, whereas the a model with a high separability power will have the highest possible ASI score of 1.0 ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The Account Takeover Insights (ATI) model performance score. '),
)

export type ATIModelPerformanceSchema = v.InferOutput<typeof ATIModelPerformanceSchema>

export const ATITrainingMetricsValueSchema = v.pipe(
  v.partial(
    v.object({
      metricDataPoints: v.intersect([
        ATIMetricDataPointsListSchema,
        v.pipe(v.any(), v.description(" The model's performance metrics data points. ")),
      ]),
      modelPerformance: v.intersect([
        ATIModelPerformanceSchema,
        v.pipe(v.any(), v.description(" The model's overall performance scores. ")),
      ]),
    }),
  ),
  v.description(' The Account Takeover Insights (ATI) model training metric details. '),
)

export type ATITrainingMetricsValueSchema = v.InferOutput<typeof ATITrainingMetricsValueSchema>

export const TrainingMetricsV2Schema = v.pipe(
  v.partial(
    v.object({
      ofi: v.intersect([
        OFITrainingMetricsValueSchema,
        v.pipe(
          v.any(),
          v.description(' The Online Fraud Insights (OFI) model training metric details. '),
        ),
      ]),
      tfi: v.intersect([
        TFITrainingMetricsValueSchema,
        v.pipe(
          v.any(),
          v.description(' The Transaction Fraud Insights (TFI) model training metric details. '),
        ),
      ]),
      ati: v.intersect([
        ATITrainingMetricsValueSchema,
        v.pipe(
          v.any(),
          v.description(' The Account Takeover Insights (ATI) model training metric details. '),
        ),
      ]),
    }),
  ),
  v.description(' The training metrics details. '),
)

export type TrainingMetricsV2Schema = v.InferOutput<typeof TrainingMetricsV2Schema>

export const AggregatedLogOddsMetricSchema = v.pipe(
  v.object({
    variableNames: v.intersect([
      ListOfStringsSchema,
      v.pipe(v.any(), v.description(' The names of all the variables. ')),
    ]),
    aggregatedVariablesImportance: v.intersect([
      FloatSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The relative importance of the variables in the list to the other event variable. ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>The log odds metric details.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  ),
)

export type AggregatedLogOddsMetricSchema = v.InferOutput<typeof AggregatedLogOddsMetricSchema>

export const ListOfAggregatedLogOddsMetricsSchema = v.array(AggregatedLogOddsMetricSchema)

export type ListOfAggregatedLogOddsMetricsSchema = v.InferOutput<
  typeof ListOfAggregatedLogOddsMetricsSchema
>

export const AggregatedVariablesImportanceMetricsSchema = v.pipe(
  v.partial(
    v.object({
      logOddsMetrics: v.intersect([
        ListOfAggregatedLogOddsMetricsSchema,
        v.pipe(v.any(), v.description(" List of variables' metrics. ")),
      ]),
    }),
  ),
  v.description(
    '<p>The details of the relative importance of the aggregated variables.</p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  ),
)

export type AggregatedVariablesImportanceMetricsSchema = v.InferOutput<
  typeof AggregatedVariablesImportanceMetricsSchema
>

export const TrainingResultV2Schema = v.pipe(
  v.partial(
    v.object({
      dataValidationMetrics: DataValidationMetricsSchema,
      trainingMetricsV2: v.intersect([
        TrainingMetricsV2Schema,
        v.pipe(v.any(), v.description(' The training metric details. ')),
      ]),
      variableImportanceMetrics: VariableImportanceMetricsSchema,
      aggregatedVariablesImportanceMetrics: v.intersect([
        AggregatedVariablesImportanceMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The variable importance metrics of the aggregated variables. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The training result details. '),
)

export type TrainingResultV2Schema = v.InferOutput<typeof TrainingResultV2Schema>

export const ModelVersionDetailSchema = v.pipe(
  v.partial(
    v.object({
      modelId: v.intersect([
        ModelIdentifierSchema,
        v.pipe(v.any(), v.description('The model ID.')),
      ]),
      modelType: v.intersect([
        ModelTypeEnumSchema,
        v.pipe(v.any(), v.description('The model type.')),
      ]),
      modelVersionNumber: v.intersect([
        FloatVersionStringSchema,
        v.pipe(v.any(), v.description('The model version number.')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the model version.')),
      ]),
      trainingDataSource: v.intersect([
        TrainingDataSourceEnumSchema,
        v.pipe(v.any(), v.description('The model version training data source.')),
      ]),
      trainingDataSchema: v.intersect([
        TrainingDataSchemaSchema,
        v.pipe(v.any(), v.description('The training data schema.')),
      ]),
      externalEventsDetail: v.intersect([
        ExternalEventsDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>EXTERNAL_EVENTS</code>.',
          ),
        ),
      ]),
      ingestedEventsDetail: v.intersect([
        IngestedEventsDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ingested events data details. This will be populated if the <code>trainingDataSource</code> for the model version is specified as <code>INGESTED_EVENTS</code>.',
          ),
        ),
      ]),
      trainingResult: v.intersect([
        TrainingResultSchema,
        v.pipe(v.any(), v.description('The training results.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the model was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the model was created.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The model version ARN.')),
      ]),
      trainingResultV2: v.intersect([
        TrainingResultV2Schema,
        v.pipe(
          v.any(),
          v.description(
            ' The training result details. The details include the relative importance of the variables. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details of the model version.'),
)

export type ModelVersionDetailSchema = v.InferOutput<typeof ModelVersionDetailSchema>

export const ModelVersionDetailListSchema = v.array(ModelVersionDetailSchema)

export type ModelVersionDetailListSchema = v.InferOutput<typeof ModelVersionDetailListSchema>

export const DescribeModelVersionsResultSchema = v.partial(
  v.object({
    modelVersionDetails: v.intersect([
      ModelVersionDetailListSchema,
      v.pipe(v.any(), v.description('The model version details.')),
    ]),
    nextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('The next token.'))]),
  }),
)

export type DescribeModelVersionsResultSchema = v.InferOutput<
  typeof DescribeModelVersionsResultSchema
>

export const ModelsMaxPageSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type ModelsMaxPageSizeSchema = v.InferOutput<typeof ModelsMaxPageSizeSchema>

export const DescribeModelVersionsRequestSchema = v.partial(
  v.object({
    modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
    modelVersionNumber: v.intersect([
      FloatVersionStringSchema,
      v.pipe(v.any(), v.description('The model version number.')),
    ]),
    modelType: v.intersect([
      ModelTypeEnumSchema,
      v.pipe(v.any(), v.description('The model type.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token from the previous results.')),
    ]),
    maxResults: v.intersect([
      ModelsMaxPageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  }),
)

export type DescribeModelVersionsRequestSchema = v.InferOutput<
  typeof DescribeModelVersionsRequestSchema
>

export const AsyncJobStatusSchema = v.picklist([
  'IN_PROGRESS_INITIALIZING',
  'IN_PROGRESS',
  'CANCEL_IN_PROGRESS',
  'CANCELED',
  'COMPLETE',
  'FAILED',
])

export type AsyncJobStatusSchema = v.InferOutput<typeof AsyncJobStatusSchema>

export const Integer2Schema = v.pipe(v.number(), v.integer())

export type Integer2Schema = v.InferOutput<typeof Integer2Schema>

export const BatchImportSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The ID of the batch import job. ')),
      ]),
      status: v.intersect([
        AsyncJobStatusSchema,
        v.pipe(v.any(), v.description('The status of the batch import job.')),
      ]),
      failureReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason batch import job failed.')),
      ]),
      startTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the batch import job started.')),
      ]),
      completionTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when batch import job completed.')),
      ]),
      inputPath: v.intersect([
        S3BucketLocationSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 location of your data file for batch import.'),
        ),
      ]),
      outputPath: v.intersect([
        S3BucketLocationSchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of your output file.')),
      ]),
      eventTypeName: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The name of the event type.')),
      ]),
      iamRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(v.any(), v.description('The ARN of the IAM role to use for this job request.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The ARN of the batch import job.')),
      ]),
      processedRecordsCount: v.intersect([
        Integer2Schema,
        v.pipe(v.any(), v.description('The number of records processed by batch import job.')),
      ]),
      failedRecordsCount: v.intersect([
        Integer2Schema,
        v.pipe(v.any(), v.description('The number of records that failed to import. ')),
      ]),
      totalRecordsCount: v.intersect([
        Integer2Schema,
        v.pipe(v.any(), v.description('The total number of records in the batch import job.')),
      ]),
    }),
  ),
  v.description('The batch import job details.'),
)

export type BatchImportSchema = v.InferOutput<typeof BatchImportSchema>

export const BatchImportListSchema = v.array(BatchImportSchema)

export type BatchImportListSchema = v.InferOutput<typeof BatchImportListSchema>

export const GetBatchImportJobsResultSchema = v.partial(
  v.object({
    batchImports: v.intersect([
      BatchImportListSchema,
      v.pipe(v.any(), v.description('An array containing the details of each batch import job.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent resquest.')),
    ]),
  }),
)

export type GetBatchImportJobsResultSchema = v.InferOutput<typeof GetBatchImportJobsResultSchema>

export const BatchImportsMaxPageSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type BatchImportsMaxPageSizeSchema = v.InferOutput<typeof BatchImportsMaxPageSizeSchema>

export const GetBatchImportJobsRequestSchema = v.partial(
  v.object({
    jobId: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The ID of the batch import job to get.')),
    ]),
    maxResults: v.intersect([
      BatchImportsMaxPageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for request.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token from the previous request.')),
    ]),
  }),
)

export type GetBatchImportJobsRequestSchema = v.InferOutput<typeof GetBatchImportJobsRequestSchema>

export const BatchPredictionSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The job ID for the batch prediction.')),
      ]),
      status: v.intersect([
        AsyncJobStatusSchema,
        v.pipe(v.any(), v.description('The batch prediction status.')),
      ]),
      failureReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason a batch prediction job failed.')),
      ]),
      startTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the batch prediction job started.')),
      ]),
      completionTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the batch prediction job completed.')),
      ]),
      lastHeartbeatTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp of most recent heartbeat indicating the batch prediction job was making progress.',
          ),
        ),
      ]),
      inputPath: v.intersect([
        S3BucketLocationSchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of your training file.')),
      ]),
      outputPath: v.intersect([
        S3BucketLocationSchema,
        v.pipe(v.any(), v.description('The Amazon S3 location of your output file.')),
      ]),
      eventTypeName: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The name of the event type.')),
      ]),
      detectorName: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The name of the detector.')),
      ]),
      detectorVersion: v.intersect([
        FloatVersionStringSchema,
        v.pipe(v.any(), v.description('The detector version. ')),
      ]),
      iamRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(v.any(), v.description('The ARN of the IAM role to use for this job request.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The ARN of batch prediction job.')),
      ]),
      processedRecordsCount: v.intersect([
        Integer2Schema,
        v.pipe(
          v.any(),
          v.description('The number of records processed by the batch prediction job.'),
        ),
      ]),
      totalRecordsCount: v.intersect([
        Integer2Schema,
        v.pipe(v.any(), v.description('The total number of records in the batch prediction job.')),
      ]),
    }),
  ),
  v.description('The batch prediction details.'),
)

export type BatchPredictionSchema = v.InferOutput<typeof BatchPredictionSchema>

export const BatchPredictionListSchema = v.array(BatchPredictionSchema)

export type BatchPredictionListSchema = v.InferOutput<typeof BatchPredictionListSchema>

export const GetBatchPredictionJobsResultSchema = v.partial(
  v.object({
    batchPredictions: v.intersect([
      BatchPredictionListSchema,
      v.pipe(
        v.any(),
        v.description('An array containing the details of each batch prediction job.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent request.')),
    ]),
  }),
)

export type GetBatchPredictionJobsResultSchema = v.InferOutput<
  typeof GetBatchPredictionJobsResultSchema
>

export const BatchPredictionsMaxPageSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type BatchPredictionsMaxPageSizeSchema = v.InferOutput<
  typeof BatchPredictionsMaxPageSizeSchema
>

export const GetBatchPredictionJobsRequestSchema = v.partial(
  v.object({
    jobId: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The batch prediction job for which to get the details.')),
    ]),
    maxResults: v.intersect([
      BatchPredictionsMaxPageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token from the previous request.')),
    ]),
  }),
)

export type GetBatchPredictionJobsRequestSchema = v.InferOutput<
  typeof GetBatchPredictionJobsRequestSchema
>

export const GetDeleteEventsByEventTypeStatusResultSchema = v.partial(
  v.object({
    eventTypeName: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The event type name.')),
    ]),
    eventsDeletionStatus: v.intersect([
      AsyncJobStatusSchema,
      v.pipe(v.any(), v.description('The deletion status.')),
    ]),
  }),
)

export type GetDeleteEventsByEventTypeStatusResultSchema = v.InferOutput<
  typeof GetDeleteEventsByEventTypeStatusResultSchema
>

export const GetDeleteEventsByEventTypeStatusRequestSchema = v.object({
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('Name of event type for which to get the deletion status.')),
  ]),
})

export type GetDeleteEventsByEventTypeStatusRequestSchema = v.InferOutput<
  typeof GetDeleteEventsByEventTypeStatusRequestSchema
>

export const GetDetectorVersionResultSchema = v.partial(
  v.object({
    detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
    detectorVersionId: v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description('The detector version ID.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The detector version description.')),
    ]),
    externalModelEndpoints: v.intersect([
      ListOfStringsSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon SageMaker model endpoints included in the detector version.'),
      ),
    ]),
    modelVersions: v.intersect([
      ListOfModelVersionsSchema,
      v.pipe(v.any(), v.description('The model versions included in the detector version. ')),
    ]),
    rules: v.intersect([
      RuleListSchema,
      v.pipe(v.any(), v.description('The rules included in the detector version.')),
    ]),
    status: v.intersect([
      DetectorVersionStatusSchema,
      v.pipe(v.any(), v.description('The status of the detector version.')),
    ]),
    lastUpdatedTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('The timestamp when the detector version was last updated. ')),
    ]),
    createdTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('The timestamp when the detector version was created. ')),
    ]),
    ruleExecutionMode: v.intersect([
      RuleExecutionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The execution mode of the rule in the dectector</p> <p> <code>FIRST_MATCHED</code> indicates that Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p> <code>ALL_MATCHED</code> indicates that Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p>',
        ),
      ),
    ]),
    arn: v.intersect([
      FraudDetectorArnSchema,
      v.pipe(v.any(), v.description('The detector version ARN.')),
    ]),
  }),
)

export type GetDetectorVersionResultSchema = v.InferOutput<typeof GetDetectorVersionResultSchema>

export const GetDetectorVersionRequestSchema = v.object({
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
  detectorVersionId: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description('The detector version ID.')),
  ]),
})

export type GetDetectorVersionRequestSchema = v.InferOutput<typeof GetDetectorVersionRequestSchema>

export const DetectorSchema = v.pipe(
  v.partial(
    v.object({
      detectorId: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The detector ID.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The detector description.')),
      ]),
      eventTypeName: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The name of the event type.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the detector was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the detector was created.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The detector ARN.')),
      ]),
    }),
  ),
  v.description('The detector.'),
)

export type DetectorSchema = v.InferOutput<typeof DetectorSchema>

export const DetectorListSchema = v.array(DetectorSchema)

export type DetectorListSchema = v.InferOutput<typeof DetectorListSchema>

export const GetDetectorsResultSchema = v.partial(
  v.object({
    detectors: v.intersect([DetectorListSchema, v.pipe(v.any(), v.description('The detectors.'))]),
    nextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('The next page token.'))]),
  }),
)

export type GetDetectorsResultSchema = v.InferOutput<typeof GetDetectorsResultSchema>

export const DetectorsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(10),
)

export type DetectorsMaxResultsSchema = v.InferOutput<typeof DetectorsMaxResultsSchema>

export const GetDetectorsRequestSchema = v.partial(
  v.object({
    detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent request.')),
    ]),
    maxResults: v.intersect([
      DetectorsMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request.')),
    ]),
  }),
)

export type GetDetectorsRequestSchema = v.InferOutput<typeof GetDetectorsRequestSchema>

export const EntityTypeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The entity type name.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The entity type description.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the entity type was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the entity type was created.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The entity type ARN.')),
      ]),
    }),
  ),
  v.description('The entity type details.'),
)

export type EntityTypeSchema = v.InferOutput<typeof EntityTypeSchema>

export const EntityTypeListSchema = v.array(EntityTypeSchema)

export type EntityTypeListSchema = v.InferOutput<typeof EntityTypeListSchema>

export const GetEntityTypesResultSchema = v.partial(
  v.object({
    entityTypes: v.intersect([
      EntityTypeListSchema,
      v.pipe(v.any(), v.description('An array of entity types.')),
    ]),
    nextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('The next page token.'))]),
  }),
)

export type GetEntityTypesResultSchema = v.InferOutput<typeof GetEntityTypesResultSchema>

export const EntityTypesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(10),
)

export type EntityTypesMaxResultsSchema = v.InferOutput<typeof EntityTypesMaxResultsSchema>

export const GetEntityTypesRequestSchema = v.partial(
  v.object({
    name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The name.'))]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent request.')),
    ]),
    maxResults: v.intersect([
      EntityTypesMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request.')),
    ]),
  }),
)

export type GetEntityTypesRequestSchema = v.InferOutput<typeof GetEntityTypesRequestSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AttributeValueSchema = v.InferOutput<typeof AttributeValueSchema>

export const EventAttributeMapSchema = v.record(v.string(), AttributeValueSchema)

export type EventAttributeMapSchema = v.InferOutput<typeof EventAttributeMapSchema>

export const EntityRestrictedStringSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z_.@+-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EntityRestrictedStringSchema = v.InferOutput<typeof EntityRestrictedStringSchema>

export const EntitySchema = v.pipe(
  v.object({
    entityType: v.intersect([StringSchema, v.pipe(v.any(), v.description('The entity type.'))]),
    entityId: v.intersect([
      EntityRestrictedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The entity ID. If you do not know the <code>entityId</code>, you can pass <code>unknown</code>, which is areserved string literal.',
        ),
      ),
    ]),
  }),
  v.description('The entity details. '),
)

export type EntitySchema = v.InferOutput<typeof EntitySchema>

export const ListOfEntitiesSchema = v.array(EntitySchema)

export type ListOfEntitiesSchema = v.InferOutput<typeof ListOfEntitiesSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      eventId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The event ID.'))]),
      eventTypeName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The event type.'))]),
      eventTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
          ),
        ),
      ]),
      eventVariables: v.intersect([
        EventAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
          ),
        ),
      ]),
      currentLabel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The label associated with the event.')),
      ]),
      labelTimestamp: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp associated with the label to update. The timestamp must be specified using ISO 8601 standard in UTC.',
          ),
        ),
      ]),
      entities: v.intersect([
        ListOfEntitiesSchema,
        v.pipe(v.any(), v.description('The event entities.')),
      ]),
    }),
  ),
  v.description('The event details.'),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const GetEventResultSchema = v.partial(
  v.object({
    event: v.intersect([EventSchema, v.pipe(v.any(), v.description('The details of the event.'))]),
  }),
)

export type GetEventResultSchema = v.InferOutput<typeof GetEventResultSchema>

export const GetEventRequestSchema = v.object({
  eventId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the event to retrieve.')),
  ]),
  eventTypeName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The event type of the event to retrieve.')),
  ]),
})

export type GetEventRequestSchema = v.InferOutput<typeof GetEventRequestSchema>

export const ModelPredictionMapSchema = v.record(v.string(), FloatSchema)

export type ModelPredictionMapSchema = v.InferOutput<typeof ModelPredictionMapSchema>

export const ModelScoresSchema = v.pipe(
  v.partial(
    v.object({
      modelVersion: v.intersect([
        ModelVersionSchema,
        v.pipe(v.any(), v.description('The model version.')),
      ]),
      scores: v.intersect([
        ModelPredictionMapSchema,
        v.pipe(v.any(), v.description("The model's fraud prediction scores.")),
      ]),
    }),
  ),
  v.description('The fraud prediction scores.'),
)

export type ModelScoresSchema = v.InferOutput<typeof ModelScoresSchema>

export const ListOfModelScoresSchema = v.array(ModelScoresSchema)

export type ListOfModelScoresSchema = v.InferOutput<typeof ListOfModelScoresSchema>

export const RuleResultSchema = v.pipe(
  v.partial(
    v.object({
      ruleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The rule ID that was matched, based on the rule execution mode.'),
        ),
      ]),
      outcomes: v.intersect([
        ListOfStringsSchema,
        v.pipe(
          v.any(),
          v.description('The outcomes of the matched rule, based on the rule execution mode.'),
        ),
      ]),
    }),
  ),
  v.description('The rule results.'),
)

export type RuleResultSchema = v.InferOutput<typeof RuleResultSchema>

export const ListOfRuleResultsSchema = v.array(RuleResultSchema)

export type ListOfRuleResultsSchema = v.InferOutput<typeof ListOfRuleResultsSchema>

export const ModelSourceSchema = v.literal('SAGEMAKER')

export type ModelSourceSchema = v.InferOutput<typeof ModelSourceSchema>

export const ExternalModelSummarySchema = v.pipe(
  v.partial(
    v.object({
      modelEndpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The endpoint of the Amazon SageMaker model.')),
      ]),
      modelSource: v.intersect([
        ModelSourceSchema,
        v.pipe(v.any(), v.description('The source of the model.')),
      ]),
    }),
  ),
  v.description('The Amazon SageMaker model.'),
)

export type ExternalModelSummarySchema = v.InferOutput<typeof ExternalModelSummarySchema>

export const ExternalModelPredictionMapSchema = v.record(v.string(), StringSchema)

export type ExternalModelPredictionMapSchema = v.InferOutput<
  typeof ExternalModelPredictionMapSchema
>

export const ExternalModelOutputsSchema = v.pipe(
  v.partial(
    v.object({
      externalModel: v.intersect([
        ExternalModelSummarySchema,
        v.pipe(v.any(), v.description('The Amazon SageMaker model.')),
      ]),
      outputs: v.intersect([
        ExternalModelPredictionMapSchema,
        v.pipe(v.any(), v.description('The fraud prediction scores from Amazon SageMaker model.')),
      ]),
    }),
  ),
  v.description('The fraud prediction scores from Amazon SageMaker model.'),
)

export type ExternalModelOutputsSchema = v.InferOutput<typeof ExternalModelOutputsSchema>

export const ListOfExternalModelOutputsSchema = v.array(ExternalModelOutputsSchema)

export type ListOfExternalModelOutputsSchema = v.InferOutput<
  typeof ListOfExternalModelOutputsSchema
>

export const GetEventPredictionResultSchema = v.partial(
  v.object({
    modelScores: v.intersect([
      ListOfModelScoresSchema,
      v.pipe(
        v.any(),
        v.description(
          'The model scores. Amazon Fraud Detector generates model scores between 0 and 1000, where 0 is low fraud risk and 1000 is high fraud risk. Model scores are directly related to the false positive rate (FPR). For example, a score of 600 corresponds to an estimated 10% false positive rate whereas a score of 900 corresponds to an estimated 2% false positive rate.',
        ),
      ),
    ]),
    ruleResults: v.intersect([
      ListOfRuleResultsSchema,
      v.pipe(v.any(), v.description('The results from the rules.')),
    ]),
    externalModelOutputs: v.intersect([
      ListOfExternalModelOutputsSchema,
      v.pipe(v.any(), v.description('The model scores for Amazon SageMaker models.')),
    ]),
  }),
)

export type GetEventPredictionResultSchema = v.InferOutput<typeof GetEventPredictionResultSchema>

export const UtcTimestampISO8601Schema = v.pipe(
  v.string(),
  v.minCodePoints(10),
  v.maxCodePoints(30),
)

export type UtcTimestampISO8601Schema = v.InferOutput<typeof UtcTimestampISO8601Schema>

export const VariableValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192))

export type VariableValueSchema = v.InferOutput<typeof VariableValueSchema>

export const EventVariableMapSchema = v.record(v.string(), VariableValueSchema)

export type EventVariableMapSchema = v.InferOutput<typeof EventVariableMapSchema>

export const BlobSchema = v.string()

export type BlobSchema = v.InferOutput<typeof BlobSchema>

export const ContentTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ContentTypeSchema = v.InferOutput<typeof ContentTypeSchema>

export const ModelEndpointDataBlobSchema = v.pipe(
  v.partial(
    v.object({
      byteBuffer: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description('The byte buffer of the Amazon SageMaker model endpoint input data blob.'),
        ),
      ]),
      contentType: v.intersect([
        ContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content type of the Amazon SageMaker model endpoint input data blob. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A pre-formed Amazon SageMaker model input you can include if your detector version includes an imported Amazon SageMaker model endpoint with pass-through input configuration.',
  ),
)

export type ModelEndpointDataBlobSchema = v.InferOutput<typeof ModelEndpointDataBlobSchema>

export const ExternalModelEndpointDataBlobMapSchema = v.record(
  v.string(),
  ModelEndpointDataBlobSchema,
)

export type ExternalModelEndpointDataBlobMapSchema = v.InferOutput<
  typeof ExternalModelEndpointDataBlobMapSchema
>

export const GetEventPredictionRequestSchema = v.object({
  detectorId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
  detectorVersionId: v.optional(
    v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description('The detector version ID.')),
    ]),
  ),
  eventId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The unique ID used to identify the event.')),
  ]),
  eventTypeName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The event type associated with the detector specified for the prediction.'),
    ),
  ]),
  entities: v.intersect([
    ListOfEntitiesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The entity type (associated with the detector\'s event type) and specific entity ID representing who performed the event. If an entity id is not available, use "UNKNOWN."',
      ),
    ),
  ]),
  eventTimestamp: v.intersect([
    UtcTimestampISO8601Schema,
    v.pipe(
      v.any(),
      v.description(
        'Timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
      ),
    ),
  ]),
  eventVariables: v.intersect([
    EventVariableMapSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.</p> <important> <p>You must provide at least one eventVariable</p> </important> <p>To ensure most accurate fraud prediction and to simplify your data preparation, Amazon Fraud Detector will replace all missing variables or values as follows:</p> <p> <b>For Amazon Fraud Detector trained models:</b> </p> <p>If a null value is provided explicitly for a variable or if a variable is missing, model will replace the null value or the missing variable (no variable name in the eventVariables map) with calculated default mean/medians for numeric variables and with special values for categorical variables.</p> <p> <b>For imported SageMaker models:</b> </p> <p>If a null value is provided explicitly for a variable, the model and rules will use “null” as the value. If a variable is not provided (no variable name in the eventVariables map), model and rules will use the default value that is provided for the variable. </p>",
      ),
    ),
  ]),
  externalModelEndpointDataBlobs: v.optional(
    v.intersect([
      ExternalModelEndpointDataBlobMapSchema,
      v.pipe(v.any(), v.description('The Amazon SageMaker model endpoint input data blobs.')),
    ]),
  ),
})

export type GetEventPredictionRequestSchema = v.InferOutput<typeof GetEventPredictionRequestSchema>

export const ResourceUnavailableExceptionSchema = v.any()

export type ResourceUnavailableExceptionSchema = v.InferOutput<
  typeof ResourceUnavailableExceptionSchema
>

export const SensitiveStringSchema = v.string()

export type SensitiveStringSchema = v.InferOutput<typeof SensitiveStringSchema>

export const EventVariableSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description(' The event variable name. ')),
      ]),
      value: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description(' The value of the event variable. ')),
      ]),
      source: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description(' The event variable source. ')),
      ]),
    }),
  ),
  v.description(
    ' Information about the summary of an event variable that was evaluated for generating prediction. ',
  ),
)

export type EventVariableSummarySchema = v.InferOutput<typeof EventVariableSummarySchema>

export const ListOfEventVariableSummariesSchema = v.array(EventVariableSummarySchema)

export type ListOfEventVariableSummariesSchema = v.InferOutput<
  typeof ListOfEventVariableSummariesSchema
>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const EvaluatedRuleSchema = v.pipe(
  v.partial(
    v.object({
      ruleId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description(' The rule ID. '))]),
      ruleVersion: v.intersect([
        WholeNumberVersionStringSchema,
        v.pipe(v.any(), v.description(' The rule version. ')),
      ]),
      expression: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description(' The rule expression. ')),
      ]),
      expressionWithValues: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description(' The rule expression value. ')),
      ]),
      outcomes: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description(' The rule outcome. ')),
      ]),
      evaluated: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Indicates whether the rule was evaluated. ')),
      ]),
      matched: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description(' Indicates whether the rule matched. ')),
      ]),
    }),
  ),
  v.description(' The details of the rule used for evaluating variable values. '),
)

export type EvaluatedRuleSchema = v.InferOutput<typeof EvaluatedRuleSchema>

export const EvaluatedRuleListSchema = v.array(EvaluatedRuleSchema)

export type EvaluatedRuleListSchema = v.InferOutput<typeof EvaluatedRuleListSchema>

export const VariableImpactExplanationSchema = v.pipe(
  v.partial(
    v.object({
      eventVariableName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The event variable name. ')),
      ]),
      relativeImpact: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            " The event variable's relative impact in terms of magnitude on the prediction scores. The relative impact values consist of a numerical rating (0-5, 5 being the highest) and direction (increased/decreased) impact of the fraud risk. ",
          ),
        ),
      ]),
      logOddsImpact: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from - infinity to + infinity.</p> <ul> <li> <p>A positive value indicates that the variable drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variable drove the risk score down.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(" The details of the event variable's impact on the prediction score. "),
)

export type VariableImpactExplanationSchema = v.InferOutput<typeof VariableImpactExplanationSchema>

export const ListOfVariableImpactExplanationsSchema = v.array(VariableImpactExplanationSchema)

export type ListOfVariableImpactExplanationsSchema = v.InferOutput<
  typeof ListOfVariableImpactExplanationsSchema
>

export const AggregatedVariablesImpactExplanationSchema = v.pipe(
  v.partial(
    v.object({
      eventVariableNames: v.intersect([
        ListOfStringsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The names of all the event variables that were used to derive the aggregated variables. ',
          ),
        ),
      ]),
      relativeImpact: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The relative impact of the aggregated variables in terms of magnitude on the prediction scores. ',
          ),
        ),
      ]),
      logOddsImpact: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The raw, uninterpreted value represented as log-odds of the fraud. These values are usually between -10 to +10, but range from -infinity to +infinity.</p> <ul> <li> <p>A positive value indicates that the variables drove the risk score up.</p> </li> <li> <p>A negative value indicates that the variables drove the risk score down.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> The details of the impact of aggregated variables on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, the model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
  ),
)

export type AggregatedVariablesImpactExplanationSchema = v.InferOutput<
  typeof AggregatedVariablesImpactExplanationSchema
>

export const ListOfAggregatedVariablesImpactExplanationsSchema = v.array(
  AggregatedVariablesImpactExplanationSchema,
)

export type ListOfAggregatedVariablesImpactExplanationsSchema = v.InferOutput<
  typeof ListOfAggregatedVariablesImpactExplanationsSchema
>

export const PredictionExplanationsSchema = v.pipe(
  v.partial(
    v.object({
      variableImpactExplanations: v.intersect([
        ListOfVariableImpactExplanationsSchema,
        v.pipe(
          v.any(),
          v.description(" The details of the event variable's impact on the prediction score. "),
        ),
      ]),
      aggregatedVariablesImpactExplanations: v.intersect([
        ListOfAggregatedVariablesImpactExplanationsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The details of the aggregated variables impact on the prediction score. </p> <p>Account Takeover Insights (ATI) model uses event variables from the login data you provide to continuously calculate a set of variables (aggregated variables) based on historical events. For example, your ATI model might calculate the number of times an user has logged in using the same IP address. In this case, event variables used to derive the aggregated variables are <code>IP address</code> and <code>user</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    " The prediction explanations that provide insight into how each event variable impacted the model version's fraud prediction score. ",
  ),
)

export type PredictionExplanationsSchema = v.InferOutput<typeof PredictionExplanationsSchema>

export const ModelVersionEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      outputVariableName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The output variable name. ')),
      ]),
      evaluationScore: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The evaluation score generated for the model version. ')),
      ]),
      predictionExplanations: v.intersect([
        PredictionExplanationsSchema,
        v.pipe(
          v.any(),
          v.description(' The prediction explanations generated for the model version. '),
        ),
      ]),
    }),
  ),
  v.description(' The model version evalutions. '),
)

export type ModelVersionEvaluationSchema = v.InferOutput<typeof ModelVersionEvaluationSchema>

export const ListOfModelVersionEvaluationsSchema = v.array(ModelVersionEvaluationSchema)

export type ListOfModelVersionEvaluationsSchema = v.InferOutput<
  typeof ListOfModelVersionEvaluationsSchema
>

export const EvaluatedModelVersionSchema = v.pipe(
  v.partial(
    v.object({
      modelId: v.intersect([StringSchema, v.pipe(v.any(), v.description(' The model ID. '))]),
      modelVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The model version. ')),
      ]),
      modelType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The model type. </p> <p>Valid values: <code>ONLINE_FRAUD_INSIGHTS</code> | <code>TRANSACTION_FRAUD_INSIGHTS</code> </p>',
          ),
        ),
      ]),
      evaluations: v.intersect([
        ListOfModelVersionEvaluationsSchema,
        v.pipe(v.any(), v.description(' Evaluations generated for the model version. ')),
      ]),
    }),
  ),
  v.description(' The model version evaluated for generating prediction. '),
)

export type EvaluatedModelVersionSchema = v.InferOutput<typeof EvaluatedModelVersionSchema>

export const ListOfEvaluatedModelVersionsSchema = v.array(EvaluatedModelVersionSchema)

export type ListOfEvaluatedModelVersionsSchema = v.InferOutput<
  typeof ListOfEvaluatedModelVersionsSchema
>

export const MapOfStringsSchema = v.record(v.string(), StringSchema)

export type MapOfStringsSchema = v.InferOutput<typeof MapOfStringsSchema>

export const EvaluatedExternalModelSchema = v.pipe(
  v.partial(
    v.object({
      modelEndpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' The endpoint of the external (Amazon Sagemaker) model. ')),
      ]),
      useEventVariables: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates whether event variables were used to generate predictions. '),
        ),
      ]),
      inputVariables: v.intersect([
        MapOfStringsSchema,
        v.pipe(v.any(), v.description(' Input variables use for generating predictions. ')),
      ]),
      outputVariables: v.intersect([
        MapOfStringsSchema,
        v.pipe(v.any(), v.description(' Output variables. ')),
      ]),
    }),
  ),
  v.description(
    ' The details of the external (Amazon Sagemaker) model evaluated for generating predictions. ',
  ),
)

export type EvaluatedExternalModelSchema = v.InferOutput<typeof EvaluatedExternalModelSchema>

export const ListOfEvaluatedExternalModelsSchema = v.array(EvaluatedExternalModelSchema)

export type ListOfEvaluatedExternalModelsSchema = v.InferOutput<
  typeof ListOfEvaluatedExternalModelsSchema
>

export const GetEventPredictionMetadataResultSchema = v.partial(
  v.object({
    eventId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description(' The event ID. '))]),
    eventTypeName: v.intersect([
      IdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The event type associated with the detector specified for this prediction. ',
        ),
      ),
    ]),
    entityId: v.intersect([StringSchema, v.pipe(v.any(), v.description(' The entity ID. '))]),
    entityType: v.intersect([StringSchema, v.pipe(v.any(), v.description(' The entity type. '))]),
    eventTimestamp: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The timestamp for when the prediction was generated for the associated event ID. ',
        ),
      ),
    ]),
    detectorId: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description(' The detector ID. ')),
    ]),
    detectorVersionId: v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description(' The detector version ID. ')),
    ]),
    detectorVersionStatus: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' The status of the detector version. ')),
    ]),
    eventVariables: v.intersect([
      ListOfEventVariableSummariesSchema,
      v.pipe(
        v.any(),
        v.description(' A list of event variables that influenced the prediction scores. '),
      ),
    ]),
    rules: v.intersect([
      EvaluatedRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' List of rules associated with the detector version that were used for evaluating variable values. ',
        ),
      ),
    ]),
    ruleExecutionMode: v.intersect([
      RuleExecutionModeSchema,
      v.pipe(
        v.any(),
        v.description(' The execution mode of the rule used for evaluating variable values. '),
      ),
    ]),
    outcomes: v.intersect([
      ListOfStringsSchema,
      v.pipe(
        v.any(),
        v.description(' The outcomes of the matched rule, based on the rule execution mode. '),
      ),
    ]),
    evaluatedModelVersions: v.intersect([
      ListOfEvaluatedModelVersionsSchema,
      v.pipe(
        v.any(),
        v.description(' Model versions that were evaluated for generating predictions. '),
      ),
    ]),
    evaluatedExternalModels: v.intersect([
      ListOfEvaluatedExternalModelsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' External (Amazon SageMaker) models that were evaluated for generating predictions. ',
        ),
      ),
    ]),
    predictionTimestamp: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp that defines when the prediction was generated. '),
      ),
    ]),
  }),
)

export type GetEventPredictionMetadataResultSchema = v.InferOutput<
  typeof GetEventPredictionMetadataResultSchema
>

export const GetEventPredictionMetadataRequestSchema = v.object({
  eventId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description(' The event ID. '))]),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description(' The event type associated with the detector specified for the prediction. '),
    ),
  ]),
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description(' The detector ID. '))]),
  detectorVersionId: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description(' The detector version ID. ')),
  ]),
  predictionTimestamp: v.intersect([
    TimeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The timestamp that defines when the prediction was generated. The timestamp must be specified using ISO 8601 standard in UTC.</p> <p>We recommend calling <a href="https://docs.aws.amazon.com/frauddetector/latest/api/API_ListEventPredictions.html">ListEventPredictions</a> first, and using the <code>predictionTimestamp</code> value in the response to provide an accurate prediction timestamp value.</p>',
      ),
    ),
  ]),
})

export type GetEventPredictionMetadataRequestSchema = v.InferOutput<
  typeof GetEventPredictionMetadataRequestSchema
>

export const EventIngestionSchema = v.picklist(['ENABLED', 'DISABLED'])

export type EventIngestionSchema = v.InferOutput<typeof EventIngestionSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const IngestedEventStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      numberOfEvents: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of stored events.')),
      ]),
      eventDataSizeInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total size of the stored events.')),
      ]),
      leastRecentEvent: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The oldest stored event.')),
      ]),
      mostRecentEvent: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The newest stored event.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the stored event was last updated. ')),
      ]),
    }),
  ),
  v.description('Data about the stored events.'),
)

export type IngestedEventStatisticsSchema = v.InferOutput<typeof IngestedEventStatisticsSchema>

export const EventTypeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The event type name.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The event type description.')),
      ]),
      eventVariables: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description('The event type event variables.')),
      ]),
      labels: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description('The event type labels.')),
      ]),
      entityTypes: v.intersect([
        NonEmptyListOfStringsSchema,
        v.pipe(v.any(), v.description('The event type entity types.')),
      ]),
      eventIngestion: v.intersect([
        EventIngestionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>Enabled</code>, Amazon Fraud Detector stores event data when you generate a prediction and uses that data to update calculated variables in near real-time. Amazon Fraud Detector uses this data, known as <code>INGESTED_EVENTS</code>, to train your model and improve fraud predictions.',
          ),
        ),
      ]),
      ingestedEventStatistics: v.intersect([
        IngestedEventStatisticsSchema,
        v.pipe(v.any(), v.description('Data about the stored events.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the event type was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the event type was created.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The entity type ARN.')),
      ]),
    }),
  ),
  v.description('The event type details.'),
)

export type EventTypeSchema = v.InferOutput<typeof EventTypeSchema>

export const EventTypeListSchema = v.array(EventTypeSchema)

export type EventTypeListSchema = v.InferOutput<typeof EventTypeListSchema>

export const GetEventTypesResultSchema = v.partial(
  v.object({
    eventTypes: v.intersect([
      EventTypeListSchema,
      v.pipe(v.any(), v.description('An array of event types.')),
    ]),
    nextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('The next page token.'))]),
  }),
)

export type GetEventTypesResultSchema = v.InferOutput<typeof GetEventTypesResultSchema>

export const EventTypesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(10),
)

export type EventTypesMaxResultsSchema = v.InferOutput<typeof EventTypesMaxResultsSchema>

export const GetEventTypesRequestSchema = v.partial(
  v.object({
    name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The name.'))]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent request.')),
    ]),
    maxResults: v.intersect([
      EventTypesMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request.')),
    ]),
  }),
)

export type GetEventTypesRequestSchema = v.InferOutput<typeof GetEventTypesRequestSchema>

export const ModelInputDataFormatSchema = v.picklist(['TEXT_CSV', 'APPLICATION_JSON'])

export type ModelInputDataFormatSchema = v.InferOutput<typeof ModelInputDataFormatSchema>

export const UseEventVariablesSchema = v.boolean()

export type UseEventVariablesSchema = v.InferOutput<typeof UseEventVariablesSchema>

export const ModelInputTemplateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2000),
)

export type ModelInputTemplateSchema = v.InferOutput<typeof ModelInputTemplateSchema>

export const ModelInputConfigurationSchema = v.pipe(
  v.object({
    eventTypeName: v.optional(
      v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The event type name.'))]),
    ),
    format: v.optional(
      v.intersect([
        ModelInputDataFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The format of the model input configuration. The format differs depending on if it is passed through to SageMaker or constructed by Amazon Fraud Detector.',
          ),
        ),
      ]),
    ),
    useEventVariables: v.intersect([
      UseEventVariablesSchema,
      v.pipe(v.any(), v.description('The event variables.')),
    ]),
    jsonInputTemplate: v.optional(
      v.intersect([
        ModelInputTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Template for constructing the JSON input-data sent to SageMaker. At event-evaluation, the placeholders for variable names in the template will be replaced with the variable values before being sent to SageMaker. ',
          ),
        ),
      ]),
    ),
    csvInputTemplate: v.optional(
      v.intersect([
        ModelInputTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Template for constructing the CSV input-data sent to SageMaker. At event-evaluation, the placeholders for variable-names in the template will be replaced with the variable values before being sent to SageMaker. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('The Amazon SageMaker model input configuration.'),
)

export type ModelInputConfigurationSchema = v.InferOutput<typeof ModelInputConfigurationSchema>

export const ModelOutputDataFormatSchema = v.picklist(['TEXT_CSV', 'APPLICATION_JSONLINES'])

export type ModelOutputDataFormatSchema = v.InferOutput<typeof ModelOutputDataFormatSchema>

export const JsonKeyToVariableMapSchema = v.record(v.string(), StringSchema)

export type JsonKeyToVariableMapSchema = v.InferOutput<typeof JsonKeyToVariableMapSchema>

export const CsvIndexToVariableMapSchema = v.record(v.string(), StringSchema)

export type CsvIndexToVariableMapSchema = v.InferOutput<typeof CsvIndexToVariableMapSchema>

export const ModelOutputConfigurationSchema = v.pipe(
  v.object({
    format: v.intersect([
      ModelOutputDataFormatSchema,
      v.pipe(v.any(), v.description('The format of the model output configuration.')),
    ]),
    jsonKeyToVariableMap: v.optional(
      v.intersect([
        JsonKeyToVariableMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of JSON keys in response from SageMaker to the Amazon Fraud Detector variables. ',
          ),
        ),
      ]),
    ),
    csvIndexToVariableMap: v.optional(
      v.intersect([
        CsvIndexToVariableMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of CSV index values in the SageMaker response to the Amazon Fraud Detector variables. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('Provides the Amazon Sagemaker model output configuration.'),
)

export type ModelOutputConfigurationSchema = v.InferOutput<typeof ModelOutputConfigurationSchema>

export const ModelEndpointStatusSchema = v.picklist(['ASSOCIATED', 'DISSOCIATED'])

export type ModelEndpointStatusSchema = v.InferOutput<typeof ModelEndpointStatusSchema>

export const ExternalModelSchema = v.pipe(
  v.partial(
    v.object({
      modelEndpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon SageMaker model endpoints.')),
      ]),
      modelSource: v.intersect([
        ModelSourceSchema,
        v.pipe(v.any(), v.description('The source of the model.')),
      ]),
      invokeModelEndpointRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The role used to invoke the model. ')),
      ]),
      inputConfiguration: v.intersect([
        ModelInputConfigurationSchema,
        v.pipe(v.any(), v.description('The input configuration.')),
      ]),
      outputConfiguration: v.intersect([
        ModelOutputConfigurationSchema,
        v.pipe(v.any(), v.description('The output configuration.')),
      ]),
      modelEndpointStatus: v.intersect([
        ModelEndpointStatusSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Fraud Detector status for the external model endpoint'),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the model was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the model was last created.')),
      ]),
      arn: v.intersect([FraudDetectorArnSchema, v.pipe(v.any(), v.description('The model ARN.'))]),
    }),
  ),
  v.description('The Amazon SageMaker model.'),
)

export type ExternalModelSchema = v.InferOutput<typeof ExternalModelSchema>

export const ExternalModelListSchema = v.array(ExternalModelSchema)

export type ExternalModelListSchema = v.InferOutput<typeof ExternalModelListSchema>

export const GetExternalModelsResultSchema = v.partial(
  v.object({
    externalModels: v.intersect([
      ExternalModelListSchema,
      v.pipe(v.any(), v.description('Gets the Amazon SageMaker models.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token to be used in subsequent requests.')),
    ]),
  }),
)

export type GetExternalModelsResultSchema = v.InferOutput<typeof GetExternalModelsResultSchema>

export const ExternalModelsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(10),
)

export type ExternalModelsMaxResultsSchema = v.InferOutput<typeof ExternalModelsMaxResultsSchema>

export const GetExternalModelsRequestSchema = v.partial(
  v.object({
    modelEndpoint: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon SageMaker model endpoint.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token for the request.')),
    ]),
    maxResults: v.intersect([
      ExternalModelsMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request.')),
    ]),
  }),
)

export type GetExternalModelsRequestSchema = v.InferOutput<typeof GetExternalModelsRequestSchema>

export const KmsEncryptionKeyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\d{12}:key\/\w{8}-\w{4}-\w{4}-\w{4}-\w{12}$/,
  ),
  v.minCodePoints(7),
  v.maxCodePoints(90),
)

export type KmsEncryptionKeyArnSchema = v.InferOutput<typeof KmsEncryptionKeyArnSchema>

export const KMSKeySchema = v.pipe(
  v.partial(
    v.object({
      kmsEncryptionKeyArn: v.intersect([
        KmsEncryptionKeyArnSchema,
        v.pipe(v.any(), v.description('The encryption key ARN.')),
      ]),
    }),
  ),
  v.description('The KMS key details.'),
)

export type KMSKeySchema = v.InferOutput<typeof KMSKeySchema>

export const GetKMSEncryptionKeyResultSchema = v.partial(
  v.object({
    kmsKey: v.intersect([KMSKeySchema, v.pipe(v.any(), v.description('The KMS encryption key.'))]),
  }),
)

export type GetKMSEncryptionKeyResultSchema = v.InferOutput<typeof GetKMSEncryptionKeyResultSchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The label name.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The label description.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the label was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the event type was created.')),
      ]),
      arn: v.intersect([FraudDetectorArnSchema, v.pipe(v.any(), v.description('The label ARN.'))]),
    }),
  ),
  v.description('The label details.'),
)

export type LabelSchema = v.InferOutput<typeof LabelSchema>

export const LabelListSchema = v.array(LabelSchema)

export type LabelListSchema = v.InferOutput<typeof LabelListSchema>

export const GetLabelsResultSchema = v.partial(
  v.object({
    labels: v.intersect([LabelListSchema, v.pipe(v.any(), v.description('An array of labels.'))]),
    nextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('The next page token.'))]),
  }),
)

export type GetLabelsResultSchema = v.InferOutput<typeof GetLabelsResultSchema>

export const LabelsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(10),
  v.maxValue(50),
)

export type LabelsMaxResultsSchema = v.InferOutput<typeof LabelsMaxResultsSchema>

export const GetLabelsRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The name of the label or labels to get.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent request.')),
    ]),
    maxResults: v.intersect([
      LabelsMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request.')),
    ]),
  }),
)

export type GetLabelsRequestSchema = v.InferOutput<typeof GetLabelsRequestSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(8192),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const GetListElementsResultSchema = v.partial(
  v.object({
    elements: v.intersect([
      ElementsListSchema,
      v.pipe(v.any(), v.description(' The list elements. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The next page token. ')),
    ]),
  }),
)

export type GetListElementsResultSchema = v.InferOutput<typeof GetListElementsResultSchema>

export const ListsElementsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(500),
  v.maxValue(5000),
)

export type ListsElementsMaxResultsSchema = v.InferOutput<typeof ListsElementsMaxResultsSchema>

export const GetListElementsRequestSchema = v.object({
  name: v.intersect([
    NoDashIdentifierSchema,
    v.pipe(v.any(), v.description(' The name of the list. ')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The next token for the subsequent request. ')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      ListsElementsMaxResultsSchema,
      v.pipe(v.any(), v.description(' The maximum number of objects to return for the request. ')),
    ]),
  ),
})

export type GetListElementsRequestSchema = v.InferOutput<typeof GetListElementsRequestSchema>

export const AllowDenyListSchema = v.pipe(
  v.object({
    name: v.intersect([
      NoDashIdentifierSchema,
      v.pipe(v.any(), v.description(' The name of the list. ')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description(' The description of the list. ')),
      ]),
    ),
    variableType: v.optional(
      v.intersect([
        VariableTypeSchema,
        v.pipe(v.any(), v.description(' The variable type of the list. ')),
      ]),
    ),
    createdTime: v.optional(
      v.intersect([TimeSchema, v.pipe(v.any(), v.description(' The time the list was created. '))]),
    ),
    updatedTime: v.optional(
      v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description(' The time the list was last updated. ')),
      ]),
    ),
    arn: v.optional(
      v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description(' The ARN of the list. ')),
      ]),
    ),
  }),
  v.description(' The metadata of a list. '),
)

export type AllowDenyListSchema = v.InferOutput<typeof AllowDenyListSchema>

export const AllowDenyListsSchema = v.array(AllowDenyListSchema)

export type AllowDenyListsSchema = v.InferOutput<typeof AllowDenyListsSchema>

export const GetListsMetadataResultSchema = v.partial(
  v.object({
    lists: v.intersect([
      AllowDenyListsSchema,
      v.pipe(
        v.any(),
        v.description(' The metadata of the specified list or all lists under the account. '),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The next page token. ')),
    ]),
  }),
)

export type GetListsMetadataResultSchema = v.InferOutput<typeof GetListsMetadataResultSchema>

export const ListsMetadataMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(5),
  v.maxValue(50),
)

export type ListsMetadataMaxResultsSchema = v.InferOutput<typeof ListsMetadataMaxResultsSchema>

export const GetListsMetadataRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      NoDashIdentifierSchema,
      v.pipe(v.any(), v.description(' The name of the list. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description(' The next token for the subsequent request. ')),
    ]),
    maxResults: v.intersect([
      ListsMetadataMaxResultsSchema,
      v.pipe(v.any(), v.description(' The maximum number of objects to return for the request. ')),
    ]),
  }),
)

export type GetListsMetadataRequestSchema = v.InferOutput<typeof GetListsMetadataRequestSchema>

export const GetModelVersionResultSchema = v.partial(
  v.object({
    modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
    modelType: v.intersect([
      ModelTypeEnumSchema,
      v.pipe(v.any(), v.description('The model type.')),
    ]),
    modelVersionNumber: v.intersect([
      FloatVersionStringSchema,
      v.pipe(v.any(), v.description('The model version number.')),
    ]),
    trainingDataSource: v.intersect([
      TrainingDataSourceEnumSchema,
      v.pipe(v.any(), v.description('The training data source.')),
    ]),
    trainingDataSchema: v.intersect([
      TrainingDataSchemaSchema,
      v.pipe(v.any(), v.description('The training data schema.')),
    ]),
    externalEventsDetail: v.intersect([
      ExternalEventsDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details of the external events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code> ',
        ),
      ),
    ]),
    ingestedEventsDetail: v.intersect([
      IngestedEventsDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details of the ingested events data used for training the model version. This will be populated if the <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        ),
      ),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The model version status.</p> <p>Possible values are:</p> <ul> <li> <p> <code>TRAINING_IN_PROGRESS</code> </p> </li> <li> <p> <code>TRAINING_COMPLETE</code> </p> </li> <li> <p> <code>ACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>ACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>ACTIVE</code> </p> </li> <li> <p> <code>INACTIVATE_REQUESTED</code> </p> </li> <li> <p> <code>INACTIVATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>INACTIVE</code> </p> </li> <li> <p> <code>ERROR</code> </p> </li> </ul>',
        ),
      ),
    ]),
    arn: v.intersect([
      FraudDetectorArnSchema,
      v.pipe(v.any(), v.description('The model version ARN.')),
    ]),
  }),
)

export type GetModelVersionResultSchema = v.InferOutput<typeof GetModelVersionResultSchema>

export const GetModelVersionRequestSchema = v.object({
  modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
  modelType: v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
  modelVersionNumber: v.intersect([
    FloatVersionStringSchema,
    v.pipe(v.any(), v.description('The model version number.')),
  ]),
})

export type GetModelVersionRequestSchema = v.InferOutput<typeof GetModelVersionRequestSchema>

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      modelId: v.intersect([
        ModelIdentifierSchema,
        v.pipe(v.any(), v.description('The model ID.')),
      ]),
      modelType: v.intersect([
        ModelTypeEnumSchema,
        v.pipe(v.any(), v.description('The model type.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The model description.')),
      ]),
      eventTypeName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the event type.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of when the model was created.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of last time the model was updated.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The ARN of the model.')),
      ]),
    }),
  ),
  v.description('The model.'),
)

export type ModelSchema = v.InferOutput<typeof ModelSchema>

export const ModelListSchema = v.array(ModelSchema)

export type ModelListSchema = v.InferOutput<typeof ModelListSchema>

export const GetModelsResultSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token to be used in subsequent requests.')),
    ]),
    models: v.intersect([ModelListSchema, v.pipe(v.any(), v.description('The array of models.'))]),
  }),
)

export type GetModelsResultSchema = v.InferOutput<typeof GetModelsResultSchema>

export const GetModelsRequestSchema = v.partial(
  v.object({
    modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
    modelType: v.intersect([
      ModelTypeEnumSchema,
      v.pipe(v.any(), v.description('The model type.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for the subsequent request.')),
    ]),
    maxResults: v.intersect([
      ModelsMaxPageSizeSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request. ')),
    ]),
  }),
)

export type GetModelsRequestSchema = v.InferOutput<typeof GetModelsRequestSchema>

export const OutcomeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The outcome name.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The outcome description.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the outcome was last updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the outcome was created.')),
      ]),
      arn: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(v.any(), v.description('The outcome ARN.')),
      ]),
    }),
  ),
  v.description('The outcome.'),
)

export type OutcomeSchema = v.InferOutput<typeof OutcomeSchema>

export const OutcomeListSchema = v.array(OutcomeSchema)

export type OutcomeListSchema = v.InferOutput<typeof OutcomeListSchema>

export const GetOutcomesResultSchema = v.partial(
  v.object({
    outcomes: v.intersect([OutcomeListSchema, v.pipe(v.any(), v.description('The outcomes. '))]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token for subsequent requests.')),
    ]),
  }),
)

export type GetOutcomesResultSchema = v.InferOutput<typeof GetOutcomesResultSchema>

export const OutcomesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(50),
  v.maxValue(100),
)

export type OutcomesMaxResultsSchema = v.InferOutput<typeof OutcomesMaxResultsSchema>

export const GetOutcomesRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      IdentifierSchema,
      v.pipe(v.any(), v.description('The name of the outcome or outcomes to get.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token for the request. ')),
    ]),
    maxResults: v.intersect([
      OutcomesMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request. ')),
    ]),
  }),
)

export type GetOutcomesRequestSchema = v.InferOutput<typeof GetOutcomesRequestSchema>

export const RuleDetailSchema = v.pipe(
  v.partial(
    v.object({
      ruleId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The rule ID.'))]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The rule description.')),
      ]),
      detectorId: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description('The detector for which the rule is associated.')),
      ]),
      ruleVersion: v.intersect([
        WholeNumberVersionStringSchema,
        v.pipe(v.any(), v.description('The rule version.')),
      ]),
      expression: v.intersect([
        RuleExpressionSchema,
        v.pipe(v.any(), v.description('The rule expression.')),
      ]),
      language: v.intersect([LanguageSchema, v.pipe(v.any(), v.description('The rule language.'))]),
      outcomes: v.intersect([
        NonEmptyListOfStringsSchema,
        v.pipe(v.any(), v.description('The rule outcomes.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('Timestamp of the last time the rule was updated.')),
      ]),
      createdTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The timestamp of when the rule was created.')),
      ]),
      arn: v.intersect([FraudDetectorArnSchema, v.pipe(v.any(), v.description('The rule ARN.'))]),
    }),
  ),
  v.description('The details of the rule.'),
)

export type RuleDetailSchema = v.InferOutput<typeof RuleDetailSchema>

export const RuleDetailListSchema = v.array(RuleDetailSchema)

export type RuleDetailListSchema = v.InferOutput<typeof RuleDetailListSchema>

export const GetRulesResultSchema = v.partial(
  v.object({
    ruleDetails: v.intersect([
      RuleDetailListSchema,
      v.pipe(v.any(), v.description('The details of the requested rule.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token to be used in subsequent requests.')),
    ]),
  }),
)

export type GetRulesResultSchema = v.InferOutput<typeof GetRulesResultSchema>

export const RulesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(50),
  v.maxValue(100),
)

export type RulesMaxResultsSchema = v.InferOutput<typeof RulesMaxResultsSchema>

export const GetRulesRequestSchema = v.object({
  ruleId: v.optional(
    v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The rule ID.'))]),
  ),
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
  ruleVersion: v.optional(
    v.intersect([
      WholeNumberVersionStringSchema,
      v.pipe(v.any(), v.description('The rule version.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The next page token.'))]),
  ),
  maxResults: v.optional(
    v.intersect([
      RulesMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of rules to return for the request.')),
    ]),
  ),
})

export type GetRulesRequestSchema = v.InferOutput<typeof GetRulesRequestSchema>

export const GetVariablesResultSchema = v.partial(
  v.object({
    variables: v.intersect([
      VariableListSchema,
      v.pipe(v.any(), v.description('The names of the variables returned. ')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token to be used in subsequent requests. ')),
    ]),
  }),
)

export type GetVariablesResultSchema = v.InferOutput<typeof GetVariablesResultSchema>

export const VariablesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(50),
  v.maxValue(100),
)

export type VariablesMaxResultsSchema = v.InferOutput<typeof VariablesMaxResultsSchema>

export const GetVariablesRequestSchema = v.partial(
  v.object({
    name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the variable. '))]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next page token of the get variable request. ')),
    ]),
    maxResults: v.intersect([
      VariablesMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The max size per page determined for the get variable request. '),
      ),
    ]),
  }),
)

export type GetVariablesRequestSchema = v.InferOutput<typeof GetVariablesRequestSchema>

export const EventPredictionSummarySchema = v.pipe(
  v.partial(
    v.object({
      eventId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description(' The event ID. '))]),
      eventTypeName: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description(' The event type. ')),
      ]),
      eventTimestamp: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description(' The timestamp of the event. ')),
      ]),
      predictionTimestamp: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description(' The timestamp when the prediction was generated. ')),
      ]),
      detectorId: v.intersect([
        IdentifierSchema,
        v.pipe(v.any(), v.description(' The detector ID. ')),
      ]),
      detectorVersionId: v.intersect([
        WholeNumberVersionStringSchema,
        v.pipe(v.any(), v.description(' The detector version ID. ')),
      ]),
    }),
  ),
  v.description(' Information about the summary of an event prediction. '),
)

export type EventPredictionSummarySchema = v.InferOutput<typeof EventPredictionSummarySchema>

export const ListOfEventPredictionSummariesSchema = v.array(EventPredictionSummarySchema)

export type ListOfEventPredictionSummariesSchema = v.InferOutput<
  typeof ListOfEventPredictionSummariesSchema
>

export const ListEventPredictionsResultSchema = v.partial(
  v.object({
    eventPredictionSummaries: v.intersect([
      ListOfEventPredictionSummariesSchema,
      v.pipe(v.any(), v.description(' The summary of the past predictions. ')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
        ),
      ),
    ]),
  }),
)

export type ListEventPredictionsResultSchema = v.InferOutput<
  typeof ListEventPredictionsResultSchema
>

export const FilterStringSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type FilterStringSchema = v.InferOutput<typeof FilterStringSchema>

export const FilterConditionSchema = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        FilterStringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A statement containing a resource property and a value to specify filter condition. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' A conditional statement for filtering a list of past predictions. '),
)

export type FilterConditionSchema = v.InferOutput<typeof FilterConditionSchema>

export const PredictionTimeRangeSchema = v.pipe(
  v.object({
    startTime: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The start time of the time period for when the predictions were generated. ',
        ),
      ),
    ]),
    endTime: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description(' The end time of the time period for when the predictions were generated. '),
      ),
    ]),
  }),
  v.description(' The time period for when the predictions were generated. '),
)

export type PredictionTimeRangeSchema = v.InferOutput<typeof PredictionTimeRangeSchema>

export const EventPredictionsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(50),
  v.maxValue(100),
)

export type EventPredictionsMaxResultsSchema = v.InferOutput<
  typeof EventPredictionsMaxResultsSchema
>

export const ListEventPredictionsRequestSchema = v.partial(
  v.object({
    eventId: v.intersect([
      FilterConditionSchema,
      v.pipe(v.any(), v.description(' The event ID. ')),
    ]),
    eventType: v.intersect([
      FilterConditionSchema,
      v.pipe(v.any(), v.description(' The event type associated with the detector. ')),
    ]),
    detectorId: v.intersect([
      FilterConditionSchema,
      v.pipe(v.any(), v.description(' The detector ID. ')),
    ]),
    detectorVersionId: v.intersect([
      FilterConditionSchema,
      v.pipe(v.any(), v.description(' The detector version ID. ')),
    ]),
    predictionTimeRange: v.intersect([
      PredictionTimeRangeSchema,
      v.pipe(v.any(), v.description(' The time period for when the predictions were generated. ')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Identifies the next page of results to return. Use the token to make the call again to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      EventPredictionsMaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(' The maximum number of predictions to return for the request. '),
      ),
    ]),
  }),
)

export type ListEventPredictionsRequestSchema = v.InferOutput<
  typeof ListEventPredictionsRequestSchema
>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token for subsequent requests. ')),
    ]),
  }),
)

export type ListTagsForResourceResultSchema = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const TagsMaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(50))

export type TagsMaxResultsSchema = v.InferOutput<typeof TagsMaxResultsSchema>

export const ListTagsForResourceRequestSchema = v.object({
  resourceARN: v.intersect([
    FraudDetectorArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN that specifies the resource whose tags you want to list.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The next token from the previous results.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      TagsMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of objects to return for the request. ')),
    ]),
  ),
})

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const PutDetectorResultSchema = v.partial(v.object({}))

export type PutDetectorResultSchema = v.InferOutput<typeof PutDetectorResultSchema>

export const PutDetectorRequestSchema = v.object({
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID. '))]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the detector.')),
    ]),
  ),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the event type.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type PutDetectorRequestSchema = v.InferOutput<typeof PutDetectorRequestSchema>

export const PutEntityTypeResultSchema = v.partial(v.object({}))

export type PutEntityTypeResultSchema = v.InferOutput<typeof PutEntityTypeResultSchema>

export const PutEntityTypeRequestSchema = v.object({
  name: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The name of the entity type.')),
  ]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The description.'))]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type PutEntityTypeRequestSchema = v.InferOutput<typeof PutEntityTypeRequestSchema>

export const PutEventTypeResultSchema = v.partial(v.object({}))

export type PutEventTypeResultSchema = v.InferOutput<typeof PutEventTypeResultSchema>

export const PutEventTypeRequestSchema = v.object({
  name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The name.'))]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the event type.')),
    ]),
  ),
  eventVariables: v.intersect([
    NonEmptyListOfStringsSchema,
    v.pipe(v.any(), v.description('The event type variables.')),
  ]),
  labels: v.optional(
    v.intersect([ListOfStringsSchema, v.pipe(v.any(), v.description('The event type labels.'))]),
  ),
  entityTypes: v.intersect([
    NonEmptyListOfStringsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The entity type for the event type. Example entity types: customer, merchant, account.',
      ),
    ),
  ]),
  eventIngestion: v.optional(
    v.intersect([
      EventIngestionSchema,
      v.pipe(v.any(), v.description('Specifies if ingenstion is enabled or disabled.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type PutEventTypeRequestSchema = v.InferOutput<typeof PutEventTypeRequestSchema>

export const PutExternalModelResultSchema = v.partial(v.object({}))

export type PutExternalModelResultSchema = v.InferOutput<typeof PutExternalModelResultSchema>

export const PutExternalModelRequestSchema = v.object({
  modelEndpoint: v.intersect([
    SageMakerEndpointIdentifierSchema,
    v.pipe(v.any(), v.description('The model endpoints name.')),
  ]),
  modelSource: v.intersect([
    ModelSourceSchema,
    v.pipe(v.any(), v.description('The source of the model.')),
  ]),
  invokeModelEndpointRoleArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The IAM role used to invoke the model endpoint.')),
  ]),
  inputConfiguration: v.intersect([
    ModelInputConfigurationSchema,
    v.pipe(v.any(), v.description('The model endpoint input configuration.')),
  ]),
  outputConfiguration: v.intersect([
    ModelOutputConfigurationSchema,
    v.pipe(v.any(), v.description('The model endpoint output configuration.')),
  ]),
  modelEndpointStatus: v.intersect([
    ModelEndpointStatusSchema,
    v.pipe(v.any(), v.description('The model endpoint’s status in Amazon Fraud Detector.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type PutExternalModelRequestSchema = v.InferOutput<typeof PutExternalModelRequestSchema>

export const PutKMSEncryptionKeyResultSchema = v.partial(v.object({}))

export type PutKMSEncryptionKeyResultSchema = v.InferOutput<typeof PutKMSEncryptionKeyResultSchema>

export const PutKMSEncryptionKeyRequestSchema = v.object({
  kmsEncryptionKeyArn: v.intersect([
    KmsEncryptionKeyArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The KMS encryption key ARN.</p> <p>The KMS key must be single-Region key. Amazon Fraud Detector does not support multi-Region KMS key.</p>',
      ),
    ),
  ]),
})

export type PutKMSEncryptionKeyRequestSchema = v.InferOutput<
  typeof PutKMSEncryptionKeyRequestSchema
>

export const PutLabelResultSchema = v.partial(v.object({}))

export type PutLabelResultSchema = v.InferOutput<typeof PutLabelResultSchema>

export const PutLabelRequestSchema = v.object({
  name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The label name.'))]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The label description.'))]),
  ),
  tags: v.optional(v.intersect([TagListSchema, v.pipe(v.any(), v.description('<p/>'))])),
})

export type PutLabelRequestSchema = v.InferOutput<typeof PutLabelRequestSchema>

export const PutOutcomeResultSchema = v.partial(v.object({}))

export type PutOutcomeResultSchema = v.InferOutput<typeof PutOutcomeResultSchema>

export const PutOutcomeRequestSchema = v.object({
  name: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The name of the outcome.'))]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The outcome description.'))]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type PutOutcomeRequestSchema = v.InferOutput<typeof PutOutcomeRequestSchema>

export const SendEventResultSchema = v.partial(v.object({}))

export type SendEventResultSchema = v.InferOutput<typeof SendEventResultSchema>

export const SendEventRequestSchema = v.object({
  eventId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The event ID to upload.')),
  ]),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The event type name of the event.')),
  ]),
  eventTimestamp: v.intersect([
    UtcTimestampISO8601Schema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp that defines when the event under evaluation occurred. The timestamp must be specified using ISO 8601 standard in UTC.',
      ),
    ),
  ]),
  eventVariables: v.intersect([
    EventVariableMapSchema,
    v.pipe(
      v.any(),
      v.description(
        "Names of the event type's variables you defined in Amazon Fraud Detector to represent data elements and their corresponding values for the event you are sending for evaluation.",
      ),
    ),
  ]),
  assignedLabel: v.optional(
    v.intersect([
      IdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The label to associate with the event. Required if specifying <code>labelTimestamp</code>.',
        ),
      ),
    ]),
  ),
  labelTimestamp: v.optional(
    v.intersect([
      UtcTimestampISO8601Schema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp associated with the label. Required if specifying <code>assignedLabel</code>.',
        ),
      ),
    ]),
  ),
  entities: v.intersect([
    ListOfEntitiesSchema,
    v.pipe(v.any(), v.description('An array of entities.')),
  ]),
})

export type SendEventRequestSchema = v.InferOutput<typeof SendEventRequestSchema>

export const TagResourceResultSchema = v.partial(v.object({}))

export type TagResourceResultSchema = v.InferOutput<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = v.object({
  resourceARN: v.intersect([
    FraudDetectorArnSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags to assign to the resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResultSchema = v.partial(v.object({}))

export type UntagResourceResultSchema = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  resourceARN: v.intersect([
    FraudDetectorArnSchema,
    v.pipe(v.any(), v.description('The ARN of the resource from which to remove the tag.')),
  ]),
  tagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The resource ARN.'))]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDetectorVersionResultSchema = v.partial(v.object({}))

export type UpdateDetectorVersionResultSchema = v.InferOutput<
  typeof UpdateDetectorVersionResultSchema
>

export const UpdateDetectorVersionRequestSchema = v.object({
  detectorId: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The parent detector ID for the detector version you want to update.'),
    ),
  ]),
  detectorVersionId: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description('The detector version ID. ')),
  ]),
  externalModelEndpoints: v.intersect([
    ListOfStringsSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon SageMaker model endpoints to include in the detector version.'),
    ),
  ]),
  rules: v.intersect([
    RuleListSchema,
    v.pipe(v.any(), v.description('The rules to include in the detector version.')),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The detector version description. ')),
    ]),
  ),
  modelVersions: v.optional(
    v.intersect([
      ListOfModelVersionsSchema,
      v.pipe(v.any(), v.description('The model versions to include in the detector version.')),
    ]),
  ),
  ruleExecutionMode: v.optional(
    v.intersect([
      RuleExecutionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The rule execution mode to add to the detector.</p> <p>If you specify <code>FIRST_MATCHED</code>, Amazon Fraud Detector evaluates rules sequentially, first to last, stopping at the first matched rule. Amazon Fraud dectector then provides the outcomes for that single rule.</p> <p>If you specifiy <code>ALL_MATCHED</code>, Amazon Fraud Detector evaluates all rules and returns the outcomes for all matched rules. You can define and edit the rule mode at the detector version level, when it is in draft status.</p> <p>The default behavior is <code>FIRST_MATCHED</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateDetectorVersionRequestSchema = v.InferOutput<
  typeof UpdateDetectorVersionRequestSchema
>

export const UpdateDetectorVersionMetadataResultSchema = v.partial(v.object({}))

export type UpdateDetectorVersionMetadataResultSchema = v.InferOutput<
  typeof UpdateDetectorVersionMetadataResultSchema
>

export const UpdateDetectorVersionMetadataRequestSchema = v.object({
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID.'))]),
  detectorVersionId: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description('The detector version ID. ')),
  ]),
  description: v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The description.'))]),
})

export type UpdateDetectorVersionMetadataRequestSchema = v.InferOutput<
  typeof UpdateDetectorVersionMetadataRequestSchema
>

export const UpdateDetectorVersionStatusResultSchema = v.partial(v.object({}))

export type UpdateDetectorVersionStatusResultSchema = v.InferOutput<
  typeof UpdateDetectorVersionStatusResultSchema
>

export const UpdateDetectorVersionStatusRequestSchema = v.object({
  detectorId: v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The detector ID. '))]),
  detectorVersionId: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description('The detector version ID. ')),
  ]),
  status: v.intersect([
    DetectorVersionStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The new status.</p> <p>The only supported values are <code>ACTIVE</code> and <code>INACTIVE</code> </p>',
      ),
    ),
  ]),
})

export type UpdateDetectorVersionStatusRequestSchema = v.InferOutput<
  typeof UpdateDetectorVersionStatusRequestSchema
>

export const UpdateEventLabelResultSchema = v.partial(v.object({}))

export type UpdateEventLabelResultSchema = v.InferOutput<typeof UpdateEventLabelResultSchema>

export const UpdateEventLabelRequestSchema = v.object({
  eventId: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the event associated with the label to update.')),
  ]),
  eventTypeName: v.intersect([
    IdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The event type of the event associated with the label to update.'),
    ),
  ]),
  assignedLabel: v.intersect([
    IdentifierSchema,
    v.pipe(v.any(), v.description('The new label to assign to the event.')),
  ]),
  labelTimestamp: v.intersect([
    UtcTimestampISO8601Schema,
    v.pipe(
      v.any(),
      v.description(
        'The timestamp associated with the label. The timestamp must be specified using ISO 8601 standard in UTC. ',
      ),
    ),
  ]),
})

export type UpdateEventLabelRequestSchema = v.InferOutput<typeof UpdateEventLabelRequestSchema>

export const UpdateListResultSchema = v.partial(v.object({}))

export type UpdateListResultSchema = v.InferOutput<typeof UpdateListResultSchema>

export const ListUpdateModeSchema = v.picklist(['REPLACE', 'APPEND', 'REMOVE'])

export type ListUpdateModeSchema = v.InferOutput<typeof ListUpdateModeSchema>

export const UpdateListRequestSchema = v.object({
  name: v.intersect([
    NoDashIdentifierSchema,
    v.pipe(v.any(), v.description(' The name of the list to update. ')),
  ]),
  elements: v.optional(
    v.intersect([
      ElementsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> One or more list elements to add or replace. If you are providing the elements, make sure to specify the <code>updateMode</code> to use. </p> <p>If you are deleting all elements from the list, use <code>REPLACE</code> for the <code>updateMode</code> and provide an empty list (0 elements).</p>',
        ),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description(' The new description. '))]),
  ),
  updateMode: v.optional(
    v.intersect([
      ListUpdateModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The update mode (type). </p> <ul> <li> <p>Use <code>APPEND</code> if you are adding elements to the list.</p> </li> <li> <p>Use <code>REPLACE</code> if you replacing existing elements in the list.</p> </li> <li> <p>Use <code>REMOVE</code> if you are removing elements from the list.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  variableType: v.optional(
    v.intersect([
      VariableTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The variable type you want to assign to the list. </p> <note> <p>You cannot update a variable type of a list that already has a variable type assigned to it. You can assign a variable type to a list only if the list does not already have a variable type.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type UpdateListRequestSchema = v.InferOutput<typeof UpdateListRequestSchema>

export const UpdateModelResultSchema = v.partial(v.object({}))

export type UpdateModelResultSchema = v.InferOutput<typeof UpdateModelResultSchema>

export const UpdateModelRequestSchema = v.object({
  modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
  modelType: v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The new model description.'))]),
  ),
})

export type UpdateModelRequestSchema = v.InferOutput<typeof UpdateModelRequestSchema>

export const UpdateModelVersionResultSchema = v.partial(
  v.object({
    modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
    modelType: v.intersect([
      ModelTypeEnumSchema,
      v.pipe(v.any(), v.description('The model type.')),
    ]),
    modelVersionNumber: v.intersect([
      FloatVersionStringSchema,
      v.pipe(v.any(), v.description('The model version number of the model version updated.')),
    ]),
    status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the updated model version.')),
    ]),
  }),
)

export type UpdateModelVersionResultSchema = v.InferOutput<typeof UpdateModelVersionResultSchema>

export const UpdateModelVersionRequestSchema = v.object({
  modelId: v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
  modelType: v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
  majorVersionNumber: v.intersect([
    WholeNumberVersionStringSchema,
    v.pipe(v.any(), v.description('The major version number.')),
  ]),
  externalEventsDetail: v.optional(
    v.intersect([
      ExternalEventsDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details of the external events data used for training the model version. Required if <code>trainingDataSource</code> is <code>EXTERNAL_EVENTS</code>.',
        ),
      ),
    ]),
  ),
  ingestedEventsDetail: v.optional(
    v.intersect([
      IngestedEventsDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details of the ingested event used for training the model version. Required if your <code>trainingDataSource</code> is <code>INGESTED_EVENTS</code>.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A collection of key and value pairs.')),
    ]),
  ),
})

export type UpdateModelVersionRequestSchema = v.InferOutput<typeof UpdateModelVersionRequestSchema>

export const UpdateModelVersionStatusResultSchema = v.partial(v.object({}))

export type UpdateModelVersionStatusResultSchema = v.InferOutput<
  typeof UpdateModelVersionStatusResultSchema
>

export const ModelVersionStatusSchema = v.picklist(['ACTIVE', 'INACTIVE', 'TRAINING_CANCELLED'])

export type ModelVersionStatusSchema = v.InferOutput<typeof ModelVersionStatusSchema>

export const UpdateModelVersionStatusRequestSchema = v.object({
  modelId: v.intersect([
    ModelIdentifierSchema,
    v.pipe(v.any(), v.description('The model ID of the model version to update.')),
  ]),
  modelType: v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
  modelVersionNumber: v.intersect([
    FloatVersionStringSchema,
    v.pipe(v.any(), v.description('The model version number.')),
  ]),
  status: v.intersect([
    ModelVersionStatusSchema,
    v.pipe(v.any(), v.description('The model version status.')),
  ]),
})

export type UpdateModelVersionStatusRequestSchema = v.InferOutput<
  typeof UpdateModelVersionStatusRequestSchema
>

export const UpdateRuleMetadataResultSchema = v.partial(v.object({}))

export type UpdateRuleMetadataResultSchema = v.InferOutput<typeof UpdateRuleMetadataResultSchema>

export const UpdateRuleMetadataRequestSchema = v.object({
  rule: v.intersect([RuleSchema, v.pipe(v.any(), v.description('The rule to update.'))]),
  description: v.intersect([
    DescriptionSchema,
    v.pipe(v.any(), v.description('The rule description.')),
  ]),
})

export type UpdateRuleMetadataRequestSchema = v.InferOutput<typeof UpdateRuleMetadataRequestSchema>

export const UpdateRuleVersionResultSchema = v.partial(
  v.object({
    rule: v.intersect([
      RuleSchema,
      v.pipe(v.any(), v.description('The new rule version that was created.')),
    ]),
  }),
)

export type UpdateRuleVersionResultSchema = v.InferOutput<typeof UpdateRuleVersionResultSchema>

export const UpdateRuleVersionRequestSchema = v.object({
  rule: v.intersect([RuleSchema, v.pipe(v.any(), v.description('The rule to update.'))]),
  description: v.optional(
    v.intersect([DescriptionSchema, v.pipe(v.any(), v.description('The description.'))]),
  ),
  expression: v.intersect([
    RuleExpressionSchema,
    v.pipe(v.any(), v.description('The rule expression.')),
  ]),
  language: v.intersect([LanguageSchema, v.pipe(v.any(), v.description('The language.'))]),
  outcomes: v.intersect([
    NonEmptyListOfStringsSchema,
    v.pipe(v.any(), v.description('The outcomes.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to assign to the rule version.')),
    ]),
  ),
})

export type UpdateRuleVersionRequestSchema = v.InferOutput<typeof UpdateRuleVersionRequestSchema>

export const UpdateVariableResultSchema = v.partial(v.object({}))

export type UpdateVariableResultSchema = v.InferOutput<typeof UpdateVariableResultSchema>

export const UpdateVariableRequestSchema = v.object({
  name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the variable.'))]),
  defaultValue: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The new default value of the variable.')),
    ]),
  ),
  description: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('The new description.'))]),
  ),
  variableType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The variable type. For more information see <a href="https://docs.aws.amazon.com/frauddetector/latest/ug/create-a-variable.html#variable-types">Variable types</a>.',
        ),
      ),
    ]),
  ),
})

export type UpdateVariableRequestSchema = v.InferOutput<typeof UpdateVariableRequestSchema>

export const AttributeKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type AttributeKeySchema = v.InferOutput<typeof AttributeKeySchema>

export const VariableNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type VariableNameSchema = v.InferOutput<typeof VariableNameSchema>
