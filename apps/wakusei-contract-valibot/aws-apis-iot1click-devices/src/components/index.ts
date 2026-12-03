import * as v from 'valibot'

export const StringMin12Max40Schema = v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(40))

export type StringMin12Max40Schema = v.InferOutput<typeof StringMin12Max40Schema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const ClaimDevicesByClaimCodeResponseSchema = v.partial(
  v.object({
    ClaimCode: v.intersect([
      StringMin12Max40Schema,
      v.pipe(v.any(), v.description('The claim code provided by the device manufacturer.')),
    ]),
    Total: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of devices associated with the claim code that has been processed in\n the claim request.',
        ),
      ),
    ]),
  }),
)

export type ClaimDevicesByClaimCodeResponseSchema = v.InferOutput<
  typeof ClaimDevicesByClaimCodeResponseSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureExceptionSchema = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenExceptionSchema = v.InferOutput<typeof ForbiddenExceptionSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const DeviceAttributesSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description('\n DeviceAttributes is a string-to-string map specified by the user.'),
)

export type DeviceAttributesSchema = v.InferOutput<typeof DeviceAttributesSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const DoubleMin0Max100Schema = v.number()

export type DoubleMin0Max100Schema = v.InferOutput<typeof DoubleMin0Max100Schema>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfStringSchema = v.InferOutput<typeof MapOfStringSchema>

export const DeviceDescriptionSchema = v.partial(
  v.object({
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
    Attributes: v.intersect([
      DeviceAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of zero or more elements of DeviceAttribute objects providing\n user specified device attributes.',
        ),
      ),
    ]),
    DeviceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the device.')),
    ]),
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A Boolean value indicating whether or not the device is enabled.'),
      ),
    ]),
    RemainingLife: v.intersect([
      DoubleMin0Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'A value between 0 and 1 inclusive, representing the fraction of life remaining for the\n device.',
        ),
      ),
    ]),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of the device, such as "button".')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description('The tags currently associated with the AWS IoT 1-Click device.'),
      ),
    ]),
  }),
)

export type DeviceDescriptionSchema = v.InferOutput<typeof DeviceDescriptionSchema>

export const DescribeDeviceResponseSchema = v.partial(
  v.object({
    DeviceDescription: v.intersect([
      DeviceDescriptionSchema,
      v.pipe(v.any(), v.description('Device details.')),
    ]),
  }),
)

export type DescribeDeviceResponseSchema = v.InferOutput<typeof DescribeDeviceResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const FinalizeDeviceClaimResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The device's final claim state.")),
    ]),
  }),
)

export type FinalizeDeviceClaimResponseSchema = v.InferOutput<
  typeof FinalizeDeviceClaimResponseSchema
>

export const PreconditionFailedExceptionSchema = v.any()

export type PreconditionFailedExceptionSchema = v.InferOutput<
  typeof PreconditionFailedExceptionSchema
>

export const ResourceConflictExceptionSchema = v.any()

export type ResourceConflictExceptionSchema = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const DeviceMethodSchema = v.partial(
  v.object({
    DeviceType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of the device, such as "button".')),
    ]),
    MethodName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the method applicable to the deviceType.')),
    ]),
  }),
)

export type DeviceMethodSchema = v.InferOutput<typeof DeviceMethodSchema>

export const ListOfDeviceMethodSchema = v.array(DeviceMethodSchema)

export type ListOfDeviceMethodSchema = v.InferOutput<typeof ListOfDeviceMethodSchema>

export const GetDeviceMethodsResponseSchema = v.partial(
  v.object({
    DeviceMethods: v.intersect([
      ListOfDeviceMethodSchema,
      v.pipe(v.any(), v.description('List of available device APIs.')),
    ]),
  }),
)

export type GetDeviceMethodsResponseSchema = v.InferOutput<typeof GetDeviceMethodsResponseSchema>

export const InitiateDeviceClaimResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The device's final claim state.")),
    ]),
  }),
)

export type InitiateDeviceClaimResponseSchema = v.InferOutput<
  typeof InitiateDeviceClaimResponseSchema
>

export const InvokeDeviceMethodResponseSchema = v.partial(
  v.object({
    DeviceMethodResponse: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A JSON encoded string containing the device method response.'),
      ),
    ]),
  }),
)

export type InvokeDeviceMethodResponseSchema = v.InferOutput<
  typeof InvokeDeviceMethodResponseSchema
>

export const RangeNotSatisfiableExceptionSchema = v.any()

export type RangeNotSatisfiableExceptionSchema = v.InferOutput<
  typeof RangeNotSatisfiableExceptionSchema
>

export const AttributesSchema = v.partial(v.object({}))

export type AttributesSchema = v.InferOutput<typeof AttributesSchema>

export const DeviceSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description('The user specified attributes associated with the device for an event.'),
      ),
    ]),
    DeviceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the device.')),
    ]),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The device type, such as "button".')),
    ]),
  }),
)

export type DeviceSchema = v.InferOutput<typeof DeviceSchema>

export const DeviceEventSchema = v.partial(
  v.object({
    Device: v.intersect([
      DeviceSchema,
      v.pipe(
        v.any(),
        v.description('An object representing the device associated with the event.'),
      ),
    ]),
    StdEvent: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A serialized JSON object representing the device-type specific event.'),
      ),
    ]),
  }),
)

export type DeviceEventSchema = v.InferOutput<typeof DeviceEventSchema>

export const ListOfDeviceEventSchema = v.array(DeviceEventSchema)

export type ListOfDeviceEventSchema = v.InferOutput<typeof ListOfDeviceEventSchema>

export const ListDeviceEventsResponseSchema = v.partial(
  v.object({
    Events: v.intersect([
      ListOfDeviceEventSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of zero or more elements describing the event(s) associated with the\n device.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListDeviceEventsResponseSchema = v.InferOutput<typeof ListDeviceEventsResponseSchema>

export const ListOfDeviceDescriptionSchema = v.array(DeviceDescriptionSchema)

export type ListOfDeviceDescriptionSchema = v.InferOutput<typeof ListOfDeviceDescriptionSchema>

export const ListDevicesResponseSchema = v.partial(
  v.object({
    Devices: v.intersect([
      ListOfDeviceDescriptionSchema,
      v.pipe(v.any(), v.description('A list of devices.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListDevicesResponseSchema = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const UnclaimDeviceResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The device's final claim state.")),
    ]),
  }),
)

export type UnclaimDeviceResponseSchema = v.InferOutput<typeof UnclaimDeviceResponseSchema>

export const UpdateDeviceStateResponseSchema = v.partial(v.object({}))

export type UpdateDeviceStateResponseSchema = v.InferOutput<typeof UpdateDeviceStateResponseSchema>

export const ClaimDevicesByClaimCodeRequestSchema = v.partial(v.object({}))

export type ClaimDevicesByClaimCodeRequestSchema = v.InferOutput<
  typeof ClaimDevicesByClaimCodeRequestSchema
>

export const DescribeDeviceRequestSchema = v.partial(v.object({}))

export type DescribeDeviceRequestSchema = v.InferOutput<typeof DescribeDeviceRequestSchema>

export const FinalizeDeviceClaimRequestSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      ),
    ]),
  }),
)

export type FinalizeDeviceClaimRequestSchema = v.InferOutput<
  typeof FinalizeDeviceClaimRequestSchema
>

export const GetDeviceMethodsRequestSchema = v.partial(v.object({}))

export type GetDeviceMethodsRequestSchema = v.InferOutput<typeof GetDeviceMethodsRequestSchema>

export const InitiateDeviceClaimRequestSchema = v.partial(v.object({}))

export type InitiateDeviceClaimRequestSchema = v.InferOutput<
  typeof InitiateDeviceClaimRequestSchema
>

export const InvokeDeviceMethodRequestSchema = v.partial(
  v.object({
    DeviceMethod: v.intersect([
      DeviceMethodSchema,
      v.pipe(v.any(), v.description('The device method to invoke.')),
    ]),
    DeviceMethodParameters: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A JSON encoded string containing the device method request parameters.'),
      ),
    ]),
  }),
)

export type InvokeDeviceMethodRequestSchema = v.InferOutput<typeof InvokeDeviceMethodRequestSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601Schema = v.InferOutput<typeof TimestampIso8601Schema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListDeviceEventsRequestSchema = v.partial(v.object({}))

export type ListDeviceEventsRequestSchema = v.InferOutput<typeof ListDeviceEventsRequestSchema>

export const ListDevicesRequestSchema = v.partial(v.object({}))

export type ListDevicesRequestSchema = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    MapOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      ),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UnclaimDeviceRequestSchema = v.partial(v.object({}))

export type UnclaimDeviceRequestSchema = v.InferOutput<typeof UnclaimDeviceRequestSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfStringSchema = v.InferOutput<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDeviceStateRequestSchema = v.partial(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('If true, the device is enabled. If false, the device is\n disabled.'),
      ),
    ]),
  }),
)

export type UpdateDeviceStateRequestSchema = v.InferOutput<typeof UpdateDeviceStateRequestSchema>
