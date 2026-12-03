import * as v from 'valibot'

export const EndpointSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EndpointSchema = v.InferOutput<typeof EndpointSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStampSchema = v.InferOutput<typeof TimeStampSchema>

export const ContainerARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:mediastore:[a-z]+-[a-z]+-\d:\d{12}:container\/[\w-]{1,255}/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ContainerARNSchema = v.InferOutput<typeof ContainerARNSchema>

export const ContainerNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ContainerNameSchema = v.InferOutput<typeof ContainerNameSchema>

export const ContainerStatusSchema = v.picklist(['ACTIVE', 'CREATING', 'DELETING'])

export type ContainerStatusSchema = v.InferOutput<typeof ContainerStatusSchema>

export const ContainerAccessLoggingEnabledSchema = v.boolean()

export type ContainerAccessLoggingEnabledSchema = v.InferOutput<
  typeof ContainerAccessLoggingEnabledSchema
>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS endpoint of the container. Use the endpoint to identify the specific container when sending requests to the data plane. The service assigns this value when the container is created. Once the value has been assigned, it does not change.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('Unix timestamp.')),
      ]),
      ARN: v.intersect([
        ContainerARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the container. The ARN has the following format:</p> <p>arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt; </p> <p>For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p>',
          ),
        ),
      ]),
      Name: v.intersect([
        ContainerNameSchema,
        v.pipe(v.any(), v.description('The name of the container.')),
      ]),
      Status: v.intersect([
        ContainerStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When the endpoint is available, the status changes to <code>ACTIVE</code>.',
          ),
        ),
      ]),
      AccessLoggingEnabled: v.intersect([
        ContainerAccessLoggingEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of access logging on the container. This value is <code>false</code> by default, indicating that AWS Elemental MediaStore does not send access logs to Amazon CloudWatch Logs. When you enable access logging on the container, MediaStore changes this value to <code>true</code>, indicating that the service delivers access logs for objects stored in that container to CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This section describes operations that you can perform on an AWS Elemental MediaStore container.',
  ),
)

export type ContainerSchema = v.InferOutput<typeof ContainerSchema>

export const CreateContainerOutputSchema = v.object({
  Container: v.intersect([
    ContainerSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>ContainerARN: The Amazon Resource Name (ARN) of the newly created container. The ARN has the following format: arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt;. For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p> <p>ContainerName: The container name as specified in the request.</p> <p>CreationTime: Unix time stamp.</p> <p>Status: The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When an endpoint is available, the status changes to <code>ACTIVE</code>.</p> <p>The return value does not include the container's endpoint. To make downstream requests, you must obtain this value by using <a>DescribeContainer</a> or <a>ListContainers</a>.</p>",
      ),
    ),
  ]),
})

export type CreateContainerOutputSchema = v.InferOutput<typeof CreateContainerOutputSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        ),
      ),
    ]),
    Value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A collection of tags associated with a container. Each tag consists of a key:value pair, which can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const CreateContainerInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name for the container. The name must be from 1 to 255 characters. Container names must be unique to your AWS account within a specific region. As an example, you could create a container named <code>movies</code> in every region, as long as you don’t have an existing container with that name.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key:value pairs that you define. These values can be anything that you want. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateContainerInputSchema = v.InferOutput<typeof CreateContainerInputSchema>

export const ContainerInUseExceptionSchema = v.any()

export type ContainerInUseExceptionSchema = v.InferOutput<typeof ContainerInUseExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerErrorSchema = v.InferOutput<typeof InternalServerErrorSchema>

export const DeleteContainerOutputSchema = v.partial(v.object({}))

export type DeleteContainerOutputSchema = v.InferOutput<typeof DeleteContainerOutputSchema>

export const DeleteContainerInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container to delete. ')),
  ]),
})

export type DeleteContainerInputSchema = v.InferOutput<typeof DeleteContainerInputSchema>

export const ContainerNotFoundExceptionSchema = v.any()

export type ContainerNotFoundExceptionSchema = v.InferOutput<
  typeof ContainerNotFoundExceptionSchema
>

export const DeleteContainerPolicyOutputSchema = v.partial(v.object({}))

export type DeleteContainerPolicyOutputSchema = v.InferOutput<
  typeof DeleteContainerPolicyOutputSchema
>

export const DeleteContainerPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container that holds the policy.')),
  ]),
})

export type DeleteContainerPolicyInputSchema = v.InferOutput<
  typeof DeleteContainerPolicyInputSchema
>

export const PolicyNotFoundExceptionSchema = v.any()

export type PolicyNotFoundExceptionSchema = v.InferOutput<typeof PolicyNotFoundExceptionSchema>

export const DeleteCorsPolicyOutputSchema = v.partial(v.object({}))

export type DeleteCorsPolicyOutputSchema = v.InferOutput<typeof DeleteCorsPolicyOutputSchema>

export const DeleteCorsPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container to remove the policy from.')),
  ]),
})

export type DeleteCorsPolicyInputSchema = v.InferOutput<typeof DeleteCorsPolicyInputSchema>

export const CorsPolicyNotFoundExceptionSchema = v.any()

export type CorsPolicyNotFoundExceptionSchema = v.InferOutput<
  typeof CorsPolicyNotFoundExceptionSchema
>

export const DeleteLifecyclePolicyOutputSchema = v.partial(v.object({}))

export type DeleteLifecyclePolicyOutputSchema = v.InferOutput<
  typeof DeleteLifecyclePolicyOutputSchema
>

export const DeleteLifecyclePolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that holds the object lifecycle policy.'),
    ),
  ]),
})

export type DeleteLifecyclePolicyInputSchema = v.InferOutput<
  typeof DeleteLifecyclePolicyInputSchema
>

export const DeleteMetricPolicyOutputSchema = v.partial(v.object({}))

export type DeleteMetricPolicyOutputSchema = v.InferOutput<typeof DeleteMetricPolicyOutputSchema>

export const DeleteMetricPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container that is associated with the metric policy that you want to delete.',
      ),
    ),
  ]),
})

export type DeleteMetricPolicyInputSchema = v.InferOutput<typeof DeleteMetricPolicyInputSchema>

export const DescribeContainerOutputSchema = v.partial(
  v.object({
    Container: v.intersect([
      ContainerSchema,
      v.pipe(v.any(), v.description('The name of the queried container.')),
    ]),
  }),
)

export type DescribeContainerOutputSchema = v.InferOutput<typeof DescribeContainerOutputSchema>

export const DescribeContainerInputSchema = v.partial(
  v.object({
    ContainerName: v.intersect([
      ContainerNameSchema,
      v.pipe(v.any(), v.description('The name of the container to query.')),
    ]),
  }),
)

export type DescribeContainerInputSchema = v.InferOutput<typeof DescribeContainerInputSchema>

export const ContainerPolicySchema = v.pipe(
  v.string(),
  v.regex(/[\x00-\x7F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type ContainerPolicySchema = v.InferOutput<typeof ContainerPolicySchema>

export const GetContainerPolicyOutputSchema = v.object({
  Policy: v.intersect([
    ContainerPolicySchema,
    v.pipe(v.any(), v.description('The contents of the access policy.')),
  ]),
})

export type GetContainerPolicyOutputSchema = v.InferOutput<typeof GetContainerPolicyOutputSchema>

export const GetContainerPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container. ')),
  ]),
})

export type GetContainerPolicyInputSchema = v.InferOutput<typeof GetContainerPolicyInputSchema>

export const OriginSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type OriginSchema = v.InferOutput<typeof OriginSchema>

export const AllowedOriginsSchema = v.pipe(v.array(OriginSchema), v.minLength(1), v.maxLength(100))

export type AllowedOriginsSchema = v.InferOutput<typeof AllowedOriginsSchema>

export const MethodNameSchema = v.picklist(['PUT', 'GET', 'DELETE', 'HEAD'])

export type MethodNameSchema = v.InferOutput<typeof MethodNameSchema>

export const AllowedMethodsSchema = v.pipe(
  v.array(MethodNameSchema),
  v.minLength(1),
  v.maxLength(4),
)

export type AllowedMethodsSchema = v.InferOutput<typeof AllowedMethodsSchema>

export const HeaderSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type HeaderSchema = v.InferOutput<typeof HeaderSchema>

export const AllowedHeadersSchema = v.pipe(v.array(HeaderSchema), v.minLength(0), v.maxLength(100))

export type AllowedHeadersSchema = v.InferOutput<typeof AllowedHeadersSchema>

export const MaxAgeSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(2147483647),
)

export type MaxAgeSecondsSchema = v.InferOutput<typeof MaxAgeSecondsSchema>

export const ExposeHeadersSchema = v.pipe(v.array(HeaderSchema), v.minLength(0), v.maxLength(100))

export type ExposeHeadersSchema = v.InferOutput<typeof ExposeHeadersSchema>

export const CorsRuleSchema = v.pipe(
  v.object({
    AllowedOrigins: v.intersect([
      AllowedOriginsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more response headers that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>Each CORS rule must have at least one <code>AllowedOrigins</code> element. The string value can include only one wildcard character (*), for example, http://*.example.com. Additionally, you can specify only one wildcard character to allow cross-origin access for all origins.</p>',
        ),
      ),
    ]),
    AllowedMethods: v.optional(
      v.intersect([
        AllowedMethodsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Identifies an HTTP method that the origin that is specified in the rule is allowed to execute.</p> <p>Each CORS rule must contain at least one <code>AllowedMethods</code> and one <code>AllowedOrigins</code> element.</p>',
          ),
        ),
      ]),
    ),
    AllowedHeaders: v.intersect([
      AllowedHeadersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies which headers are allowed in a preflight <code>OPTIONS</code> request through the <code>Access-Control-Request-Headers</code> header. Each header name that is specified in <code>Access-Control-Request-Headers</code> must have a corresponding entry in the rule. Only the headers that were requested are sent back. </p> <p>This element can contain only one wildcard character (*).</p>',
        ),
      ),
    ]),
    MaxAgeSeconds: v.optional(
      v.intersect([
        MaxAgeSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time in seconds that your browser caches the preflight response for the specified resource.</p> <p>A CORS rule can have only one <code>MaxAgeSeconds</code> element.</p>',
          ),
        ),
      ]),
    ),
    ExposeHeaders: v.optional(
      v.intersect([
        ExposeHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more headers in the response that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>This element is optional for each rule.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A rule for a CORS policy. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.',
  ),
)

export type CorsRuleSchema = v.InferOutput<typeof CorsRuleSchema>

export const CorsPolicySchema = v.pipe(
  v.pipe(v.array(CorsRuleSchema), v.minLength(1), v.maxLength(100)),
  v.description('The CORS policy of the container. '),
)

export type CorsPolicySchema = v.InferOutput<typeof CorsPolicySchema>

export const GetCorsPolicyOutputSchema = v.object({
  CorsPolicy: v.intersect([
    CorsPolicySchema,
    v.pipe(v.any(), v.description('The CORS policy assigned to the container.')),
  ]),
})

export type GetCorsPolicyOutputSchema = v.InferOutput<typeof GetCorsPolicyOutputSchema>

export const GetCorsPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container that the policy is assigned to.')),
  ]),
})

export type GetCorsPolicyInputSchema = v.InferOutput<typeof GetCorsPolicyInputSchema>

export const LifecyclePolicySchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(0),
  v.maxCodePoints(8192),
)

export type LifecyclePolicySchema = v.InferOutput<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyOutputSchema = v.object({
  LifecyclePolicy: v.intersect([
    LifecyclePolicySchema,
    v.pipe(
      v.any(),
      v.description('The object lifecycle policy that is assigned to the container.'),
    ),
  ]),
})

export type GetLifecyclePolicyOutputSchema = v.InferOutput<typeof GetLifecyclePolicyOutputSchema>

export const GetLifecyclePolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that the object lifecycle policy is assigned to.'),
    ),
  ]),
})

export type GetLifecyclePolicyInputSchema = v.InferOutput<typeof GetLifecyclePolicyInputSchema>

export const ContainerLevelMetricsSchema = v.picklist(['ENABLED', 'DISABLED'])

export type ContainerLevelMetricsSchema = v.InferOutput<typeof ContainerLevelMetricsSchema>

export const ObjectGroupSchema = v.pipe(
  v.string(),
  v.regex(/\/?(?:[A-Za-z0-9_=:\.\-\~\*]+\/){0,10}(?:[A-Za-z0-9_=:\.\-\~\*]+)?\/?/),
  v.minCodePoints(1),
  v.maxCodePoints(900),
)

export type ObjectGroupSchema = v.InferOutput<typeof ObjectGroupSchema>

export const ObjectGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(30),
)

export type ObjectGroupNameSchema = v.InferOutput<typeof ObjectGroupNameSchema>

export const MetricPolicyRuleSchema = v.pipe(
  v.object({
    ObjectGroup: v.intersect([
      ObjectGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'A path or file name that defines which objects to include in the group. Wildcards (*) are acceptable.',
        ),
      ),
    ]),
    ObjectGroupName: v.intersect([
      ObjectGroupNameSchema,
      v.pipe(v.any(), v.description('A name that allows you to refer to the object group.')),
    ]),
  }),
  v.description(
    'A setting that enables metrics at the object level. Each rule contains an object group and an object group name. If the policy includes the MetricPolicyRules parameter, you must include at least one rule. Each metric policy can include up to five rules by default. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
  ),
)

export type MetricPolicyRuleSchema = v.InferOutput<typeof MetricPolicyRuleSchema>

export const MetricPolicyRulesSchema = v.pipe(
  v.array(MetricPolicyRuleSchema),
  v.minLength(1),
  v.maxLength(300),
)

export type MetricPolicyRulesSchema = v.InferOutput<typeof MetricPolicyRulesSchema>

export const MetricPolicySchema = v.pipe(
  v.object({
    ContainerLevelMetrics: v.intersect([
      ContainerLevelMetricsSchema,
      v.pipe(
        v.any(),
        v.description('A setting to enable or disable metrics at the container level.'),
      ),
    ]),
    MetricPolicyRules: v.optional(
      v.intersect([
        MetricPolicyRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A parameter that holds an array of rules that enable metrics at the object level. This parameter is optional, but if you choose to include it, you must also include at least one rule. By default, you can include up to five rules. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The metric policy that is associated with the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include rules to define groups of objects that you want MediaStore to send object-level metrics for.</p> <p>To view examples of how to construct a metric policy for your use case, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-metric-examples.html">Example Metric Policies</a>.</p>',
  ),
)

export type MetricPolicySchema = v.InferOutput<typeof MetricPolicySchema>

export const GetMetricPolicyOutputSchema = v.object({
  MetricPolicy: v.intersect([
    MetricPolicySchema,
    v.pipe(
      v.any(),
      v.description('The metric policy that is associated with the specific container.'),
    ),
  ]),
})

export type GetMetricPolicyOutputSchema = v.InferOutput<typeof GetMetricPolicyOutputSchema>

export const GetMetricPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that is associated with the metric policy.'),
    ),
  ]),
})

export type GetMetricPolicyInputSchema = v.InferOutput<typeof GetMetricPolicyInputSchema>

export const ContainerListSchema = v.array(ContainerSchema)

export type ContainerListSchema = v.InferOutput<typeof ContainerListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z=\/+]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const ListContainersOutputSchema = v.object({
  Containers: v.intersect([
    ContainerListSchema,
    v.pipe(v.any(), v.description('The names of the containers.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>NextToken</code> is the token to use in the next call to <code>ListContainers</code>. This token is returned only if you included the <code>MaxResults</code> tag in the original command, and only if there are still containers to return. ',
        ),
      ),
    ]),
  ),
})

export type ListContainersOutputSchema = v.InferOutput<typeof ListContainersOutputSchema>

export const ContainerListLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ContainerListLimitSchema = v.InferOutput<typeof ContainerListLimitSchema>

export const ListContainersInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Only if you used <code>MaxResults</code> in the first command, enter the token (which was included in the previous response) to obtain the next set of containers. This token is included in a response only if there actually are more containers to list.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ContainerListLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enter the maximum number of containers in the response. Use from 1 to 255 characters. ',
        ),
      ),
    ]),
  }),
)

export type ListContainersInputSchema = v.InferOutput<typeof ListContainersInputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('An array of key:value pairs that are assigned to the container.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutputSchema = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.object({
  Resource: v.intersect([
    ContainerARNSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the container.')),
  ]),
})

export type ListTagsForResourceInputSchema = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const PutContainerPolicyOutputSchema = v.partial(v.object({}))

export type PutContainerPolicyOutputSchema = v.InferOutput<typeof PutContainerPolicyOutputSchema>

export const PutContainerPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container.')),
  ]),
  Policy: v.intersect([
    ContainerPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The contents of the policy, which includes the following: </p> <ul> <li> <p>One <code>Version</code> tag</p> </li> <li> <p>One <code>Statement</code> tag that contains the standard tags for the policy.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type PutContainerPolicyInputSchema = v.InferOutput<typeof PutContainerPolicyInputSchema>

export const PutCorsPolicyOutputSchema = v.partial(v.object({}))

export type PutCorsPolicyOutputSchema = v.InferOutput<typeof PutCorsPolicyOutputSchema>

export const PutCorsPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to assign the CORS policy to.'),
    ),
  ]),
  CorsPolicy: v.intersect([
    CorsPolicySchema,
    v.pipe(v.any(), v.description('The CORS policy to apply to the container. ')),
  ]),
})

export type PutCorsPolicyInputSchema = v.InferOutput<typeof PutCorsPolicyInputSchema>

export const PutLifecyclePolicyOutputSchema = v.partial(v.object({}))

export type PutLifecyclePolicyOutputSchema = v.InferOutput<typeof PutLifecyclePolicyOutputSchema>

export const PutLifecyclePolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container that you want to assign the object lifecycle policy to.',
      ),
    ),
  ]),
  LifecyclePolicy: v.intersect([
    LifecyclePolicySchema,
    v.pipe(v.any(), v.description('The object lifecycle policy to apply to the container.')),
  ]),
})

export type PutLifecyclePolicyInputSchema = v.InferOutput<typeof PutLifecyclePolicyInputSchema>

export const PutMetricPolicyOutputSchema = v.partial(v.object({}))

export type PutMetricPolicyOutputSchema = v.InferOutput<typeof PutMetricPolicyOutputSchema>

export const PutMetricPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to add the metric policy to.'),
    ),
  ]),
  MetricPolicy: v.intersect([
    MetricPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The metric policy that you want to associate with the container. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include up to five rules to define groups of objects that you want MediaStore to send object-level metrics for. If you include rules in the policy, construct each rule with both of the following:</p> <ul> <li> <p>An object group that defines which objects to include in the group. The definition can be a path or a file name, but it can't have more than 900 characters. Valid characters are: a-z, A-Z, 0-9, _ (underscore), = (equal), : (colon), . (period), - (hyphen), ~ (tilde), / (forward slash), and * (asterisk). Wildcards (*) are acceptable.</p> </li> <li> <p>An object group name that allows you to refer to the object group. The name can't have more than 30 characters. Valid characters are: a-z, A-Z, 0-9, and _ (underscore).</p> </li> </ul>",
      ),
    ),
  ]),
})

export type PutMetricPolicyInputSchema = v.InferOutput<typeof PutMetricPolicyInputSchema>

export const StartAccessLoggingOutputSchema = v.partial(v.object({}))

export type StartAccessLoggingOutputSchema = v.InferOutput<typeof StartAccessLoggingOutputSchema>

export const StartAccessLoggingInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to start access logging on.'),
    ),
  ]),
})

export type StartAccessLoggingInputSchema = v.InferOutput<typeof StartAccessLoggingInputSchema>

export const StopAccessLoggingOutputSchema = v.partial(v.object({}))

export type StopAccessLoggingOutputSchema = v.InferOutput<typeof StopAccessLoggingOutputSchema>

export const StopAccessLoggingInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to stop access logging on.'),
    ),
  ]),
})

export type StopAccessLoggingInputSchema = v.InferOutput<typeof StopAccessLoggingInputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutputSchema = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
  Resource: v.intersect([
    ContainerARNSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the container. ')),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of key:value pairs that you want to add to the container. You need to specify only the tags that you want to add or update. For example, suppose a container already has two tags (customer:CompanyA and priority:High). You want to change the priority tag and also add a third tag (type:Contract). For TagResource, you specify the following tags: priority:Medium, type:Contract. The result is that your container has three tags: customer:CompanyA, priority:Medium, and type:Contract.',
      ),
    ),
  ]),
})

export type TagResourceInputSchema = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutputSchema = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
  Resource: v.intersect([
    ContainerARNSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the container.')),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A comma-separated list of keys for tags that you want to remove from the container. For example, if your container has two tags (customer:CompanyA and priority:High) and you want to remove one of the tags (priority:High), you specify the key for the tag that you want to remove (priority).',
      ),
    ),
  ]),
})

export type UntagResourceInputSchema = v.InferOutput<typeof UntagResourceInputSchema>
