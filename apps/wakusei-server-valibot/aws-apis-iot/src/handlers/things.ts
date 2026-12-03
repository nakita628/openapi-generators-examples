import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttachThingPrincipalResponseSchema,
  AttributesSchema,
  CreateThingResponseSchema,
  DeleteThingResponseSchema,
  DescribeJobExecutionResponseSchema,
  DescribeThingResponseSchema,
  DetachThingPrincipalResponseSchema,
  DetailsValueSchema,
  FlagSchema,
  ListJobExecutionsForThingResponseSchema,
  ListThingGroupsForThingResponseSchema,
  ListThingPrincipalsResponseSchema,
  ListThingsResponseSchema,
  RegisterThingResponseSchema,
  UpdateThingResponseSchema,
  ValueSchema,
} from '../components'

export const putThingsThingNamePrincipalsXAmznPrincipal = os
  .route({
    method: 'PUT',
    path: '/things/{thingName}/principals#x-amzn-principal',
    description:
      '<p>Attaches the specified principal to the specified thing. A principal can be X.509 certificates, Amazon Cognito identities or federated identities.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachThingPrincipal</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(AttachThingPrincipalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThingsThingNamePrincipalsXAmznPrincipal = os
  .route({
    method: 'DELETE',
    path: '/things/{thingName}/principals#x-amzn-principal',
    description:
      '<p>Detaches the specified principal from the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachThingPrincipal</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DetachThingPrincipalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putThingsThingNameJobsJobIdCancel = os
  .route({
    method: 'PUT',
    path: '/things/{thingName}/jobs/{jobId}/cancel',
    description:
      '<p>Cancels the execution of a job for a given thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelJobExecution</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
          ),
        ),
      ),
      statusDetails: v.optional(
        v.pipe(
          v.record(v.string(), DetailsValueSchema),
          v.description(
            'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingsThingName = os
  .route({
    method: 'GET',
    path: '/things/{thingName}',
    description:
      '<p>Gets information about the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(DescribeThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingsThingName = os
  .route({
    method: 'POST',
    path: '/things/{thingName}',
    description:
      '<p>Creates a thing record in the registry. If this call is made multiple times using the same thing name and configuration, the call will succeed. If this call is made with the same thing name but different configuration a <code>ResourceAlreadyExistsException</code> is thrown.</p> <note> <p>This is a control plane operation. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-authorization.html">Authorization</a> for information about authorizing control plane actions.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      thingTypeName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the thing type associated with the new thing.'),
        ),
      ),
      attributePayload: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attributes: v.intersect([
                AttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                  ),
                ),
              ]),
              merge: v.intersect([
                FlagSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The attribute payload.'),
        ),
      ),
      billingGroupName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the billing group the thing will be added to.'),
        ),
      ),
    }),
  )
  .output(CreateThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThingsThingName = os
  .route({
    method: 'DELETE',
    path: '/things/{thingName}',
    description:
      '<p>Deletes the specified thing. Returns successfully with no error if the deletion is successful or you specify a thing that doesn\'t exist.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(DeleteThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchThingsThingName = os
  .route({
    method: 'PATCH',
    path: '/things/{thingName}',
    description:
      '<p>Updates the data for a thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      thingTypeName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the thing type.'),
        ),
      ),
      attributePayload: v.optional(
        v.pipe(
          v.partial(
            v.object({
              attributes: v.intersect([
                AttributesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                  ),
                ),
              ]),
              merge: v.intersect([
                FlagSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The attribute payload.'),
        ),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
          ),
        ),
      ),
      removeThingType: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Remove a thing type association. If <b>true</b>, the association is removed.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumber = os
  .route({
    method: 'DELETE',
    path: '/things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}',
    description:
      '<p>Deletes a job execution.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteJobExecution</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      executionNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingsThingNameJobsJobId = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/jobs/{jobId}',
    description:
      '<p>Describes a job execution.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeJobExecution</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      executionNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(DescribeJobExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingsThingNameJobs = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/jobs',
    description:
      '<p>Lists the job executions for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobExecutionsForThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      status: v.optional(
        v.picklist([
          'QUEUED',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'TIMED_OUT',
          'REJECTED',
          'REMOVED',
          'CANCELED',
        ]),
      ),
      namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      nextToken: v.optional(v.string()),
      jobId: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
    }),
  )
  .output(ListJobExecutionsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingsThingNameThingGroups = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/thing-groups',
    description:
      '<p>List the thing groups to which the specified thing belongs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingGroupsForThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListThingGroupsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingsThingNamePrincipals = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/principals',
    description:
      '<p>Lists the principals associated with the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingPrincipals</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListThingPrincipalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThings = os
  .route({
    method: 'GET',
    path: '/things',
    description:
      '<p>Lists your things. Use the <b>attributeName</b> and <b>attributeValue</b> parameters to filter your things. For example, calling <code>ListThings</code> with attributeName=Color and attributeValue=Red retrieves all things in the registry that contain an attribute <b>Color</b> with the value <b>Red</b>. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/thing-registry.html#list-things">List Things</a> from the <i>Amazon Web Services IoT Core Developer Guide</i>.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThings</a> action.</p> <note> <p>You will not be charged for calling this API if an <code>Access denied</code> error is returned. You will also not be charged if no attributes or pagination token was provided in request and no pagination token and no results were returned.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      attributeName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.,@\/:#-]+/), v.maxCodePoints(128)),
      ),
      attributeValue: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.,@\/:#-]*/), v.maxCodePoints(800)),
      ),
      thingTypeName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      usePrefixAttributeValue: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListThingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThings = os
  .route({
    method: 'POST',
    path: '/things',
    description:
      '<p>Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs. These calls might exceed your account level <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_iot"> IoT Throttling Limits</a> and cause throttle errors. Please contact <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Customer Support</a> to raise your throttling limits if necessary.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      templateBody: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
        v.description(
          'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
        ),
      ),
      parameters: v.optional(
        v.pipe(
          v.record(v.string(), ValueSchema),
          v.description(
            'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
          ),
        ),
      ),
    }),
  )
  .output(RegisterThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
