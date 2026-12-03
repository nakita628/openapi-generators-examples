import { type } from 'arktype'

export const DeleteHumanLoopResponseSchema = type({})

export type DeleteHumanLoopResponseSchema = typeof DeleteHumanLoopResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const HumanLoopStatusSchema = type(
  "'InProgress' | 'Failed' | 'Completed' | 'Stopped' | 'Stopping'",
)

export type HumanLoopStatusSchema = typeof HumanLoopStatusSchema.infer

export const HumanLoopNameSchema = type('string')
  .and(/^[a-z0-9](-*[a-z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type HumanLoopNameSchema = typeof HumanLoopNameSchema.infer

export const HumanLoopArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:human-loop\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HumanLoopArnSchema = typeof HumanLoopArnSchema.infer

export const FlowDefinitionArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FlowDefinitionArnSchema = typeof FlowDefinitionArnSchema.infer

export const HumanLoopOutputSchema = type({
  OutputS3Uri: type(StringSchema).and(
    type('unknown').describe(
      'The location of the Amazon S3 object where Amazon Augmented AI stores your human loop output.',
    ),
  ),
}).describe('Information about where the human output will be stored.')

export type HumanLoopOutputSchema = typeof HumanLoopOutputSchema.infer

export const DescribeHumanLoopResponseSchema = type({
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe('The creation time when Amazon Augmented AI created the human loop.'),
  ),
  'FailureReason?': type(StringSchema).and(
    type('unknown').describe(
      'The reason why a human loop failed. The failure reason is returned when the status of the human loop is <code>Failed</code>.',
    ),
  ),
  'FailureCode?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A failure code that identifies the type of failure.</p> <p>Possible values: <code>ValidationError</code>, <code>Expired</code>, <code>InternalError</code> </p>',
    ),
  ),
  HumanLoopStatus: type(HumanLoopStatusSchema).and(
    type('unknown').describe('The status of the human loop. '),
  ),
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe(
      'The name of the human loop. The name must be lowercase, unique within the Region in your account, and can have up to 63 characters. Valid characters: a-z, 0-9, and - (hyphen).',
    ),
  ),
  HumanLoopArn: type(HumanLoopArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the human loop.'),
  ),
  FlowDefinitionArn: type(FlowDefinitionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the flow definition.'),
  ),
  'HumanLoopOutput?': type(HumanLoopOutputSchema).and(
    type('unknown').describe(
      'An object that contains information about the output of the human loop.',
    ),
  ),
})

export type DescribeHumanLoopResponseSchema = typeof DescribeHumanLoopResponseSchema.infer

export const FailureReasonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type FailureReasonSchema = typeof FailureReasonSchema.infer

export const HumanLoopSummarySchema = type({
  'HumanLoopName?': type(HumanLoopNameSchema).and(
    type('unknown').describe('The name of the human loop.'),
  ),
  'HumanLoopStatus?': type(HumanLoopStatusSchema).and(
    type('unknown').describe('The status of the human loop. '),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('When Amazon Augmented AI created the human loop.'),
  ),
  'FailureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(
      'The reason why the human loop failed. A failure reason is returned when the status of the human loop is <code>Failed</code>.',
    ),
  ),
  'FlowDefinitionArn?': type(FlowDefinitionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the flow definition used to configure the human loop.',
    ),
  ),
}).describe('Summary information about the human loop.')

export type HumanLoopSummarySchema = typeof HumanLoopSummarySchema.infer

export const HumanLoopSummariesSchema = type(HumanLoopSummarySchema).array()

export type HumanLoopSummariesSchema = typeof HumanLoopSummariesSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListHumanLoopsResponseSchema = type({
  HumanLoopSummaries: type(HumanLoopSummariesSchema).and(
    type('unknown').describe('An array of objects that contain information about the human loops.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to display the next page of results.'),
  ),
})

export type ListHumanLoopsResponseSchema = typeof ListHumanLoopsResponseSchema.infer

export const StartHumanLoopResponseSchema = type({
  'HumanLoopArn?': type(HumanLoopArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the human loop.'),
  ),
})

export type StartHumanLoopResponseSchema = typeof StartHumanLoopResponseSchema.infer

export const InputContentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 3145728 || ctx.mustBe('at most 3145728 characters'),
)

export type InputContentSchema = typeof InputContentSchema.infer

export const ContentClassifierSchema = type(
  "'FreeOfPersonallyIdentifiableInformation' | 'FreeOfAdultContent'",
)

export type ContentClassifierSchema = typeof ContentClassifierSchema.infer

export const ContentClassifiersSchema = type(type(ContentClassifierSchema).array()).and(
  type('unknown[] <= 256'),
)

export type ContentClassifiersSchema = typeof ContentClassifiersSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const StopHumanLoopResponseSchema = type({})

export type StopHumanLoopResponseSchema = typeof StopHumanLoopResponseSchema.infer

export const DeleteHumanLoopRequestSchema = type({})

export type DeleteHumanLoopRequestSchema = typeof DeleteHumanLoopRequestSchema.infer

export const DescribeHumanLoopRequestSchema = type({})

export type DescribeHumanLoopRequestSchema = typeof DescribeHumanLoopRequestSchema.infer

export const HumanLoopDataAttributesSchema = type({
  ContentClassifiers: type(ContentClassifiersSchema).and(
    type('unknown').describe(
      '<p>Declares that your content is free of personally identifiable information or adult content.</p> <p>Amazon SageMaker can restrict the Amazon Mechanical Turk workers who can view your task based on this information.</p>',
    ),
  ),
}).describe(
  'Attributes of the data specified by the customer. Use these to describe the data to be labeled.',
)

export type HumanLoopDataAttributesSchema = typeof HumanLoopDataAttributesSchema.infer

export const HumanLoopInputSchema = type({
  InputContent: type(InputContentSchema).and(
    type('unknown').describe(
      'Serialized input from the human loop. The input must be a string representation of a file in JSON format.',
    ),
  ),
}).describe('An object containing the human loop input in JSON format.')

export type HumanLoopInputSchema = typeof HumanLoopInputSchema.infer

export const SortOrderSchema = type("'Ascending' | 'Descending'")

export type SortOrderSchema = typeof SortOrderSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListHumanLoopsRequestSchema = type({})

export type ListHumanLoopsRequestSchema = typeof ListHumanLoopsRequestSchema.infer

export const StartHumanLoopRequestSchema = type({
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe('The name of the human loop.'),
  ),
  FlowDefinitionArn: type(FlowDefinitionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the flow definition associated with this human loop.',
    ),
  ),
  HumanLoopInput: type(HumanLoopInputSchema).and(
    type('unknown').describe('An object that contains information about the human loop.'),
  ),
  'DataAttributes?': type(HumanLoopDataAttributesSchema).and(
    type('unknown').describe(
      'Attributes of the specified data. Use <code>DataAttributes</code> to specify if your data is free of personally identifiable information and/or free of adult content.',
    ),
  ),
})

export type StartHumanLoopRequestSchema = typeof StartHumanLoopRequestSchema.infer

export const StopHumanLoopRequestSchema = type({
  HumanLoopName: type(HumanLoopNameSchema).and(
    type('unknown').describe('The name of the human loop that you want to stop.'),
  ),
})

export type StopHumanLoopRequestSchema = typeof StopHumanLoopRequestSchema.infer
