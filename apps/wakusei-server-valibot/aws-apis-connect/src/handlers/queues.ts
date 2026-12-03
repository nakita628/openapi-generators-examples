import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ContactFlowIdSchema,
  CreateQueueResponseSchema,
  DescribeQueueResponseSchema,
  ListQueueQuickConnectsResponseSchema,
  OutboundCallerIdNameSchema,
  PhoneNumberIdSchema,
  QuickConnectIdSchema,
  TagValueSchema,
} from '../components'

export const postQueuesInstanceIdQueueIdAssociateQuickConnects = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/associate-quick-connects',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a set of quick connects with a queue.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      QuickConnectIds: v.pipe(
        v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
        v.description('The quick connects to associate with this queue.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueuesInstanceId = os
  .route({
    method: 'PUT',
    path: '/queues/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a new queue for the specified Amazon Connect instance.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The name of the queue.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description('The description of the queue.'),
        ),
      ),
      OutboundCallerConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              OutboundCallerIdName: v.intersect([
                OutboundCallerIdNameSchema,
                v.pipe(v.any(), v.description('The caller ID name.')),
              ]),
              OutboundCallerIdNumberId: v.intersect([
                PhoneNumberIdSchema,
                v.pipe(v.any(), v.description('The caller ID number.')),
              ]),
              OutboundFlowId: v.intersect([
                ContactFlowIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The outbound whisper flow to be used during an outbound call.'),
                ),
              ]),
            }),
          ),
          v.description('The outbound caller ID name, number, and outbound whisper flow.'),
        ),
      ),
      HoursOfOperationId: v.pipe(
        v.string(),
        v.description('The identifier for the hours of operation.'),
      ),
      MaxContacts: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The maximum number of contacts that can be in the queue before it is considered full.',
          ),
        ),
      ),
      QuickConnectIds: v.optional(
        v.pipe(
          v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('The quick connects available to agents who are working the queue.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
    }),
  )
  .output(CreateQueueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesInstanceIdQueueId = os
  .route({
    method: 'GET',
    path: '/queues/{InstanceId}/{QueueId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified queue.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
    }),
  )
  .output(DescribeQueueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesInstanceIdQueueIdDisassociateQuickConnects = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/disassociate-quick-connects',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Disassociates a set of quick connects from a queue.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      QuickConnectIds: v.pipe(
        v.pipe(v.array(QuickConnectIdSchema), v.minLength(1), v.maxLength(50)),
        v.description('The quick connects to disassociate from the queue.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesInstanceIdQueueIdQuickConnects = os
  .route({
    method: 'GET',
    path: '/queues/{InstanceId}/{QueueId}/quick-connects',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the quick connects associated with a queue.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListQueueQuickConnectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesInstanceIdQueueIdHoursOfOperation = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/hours-of-operation',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation for the specified queue.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      HoursOfOperationId: v.pipe(
        v.string(),
        v.description('The identifier for the hours of operation.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesInstanceIdQueueIdMaxContacts = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/max-contacts',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the maximum number of contacts allowed in a queue before it is considered full.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      MaxContacts: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The maximum number of contacts that can be in the queue before it is considered full.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesInstanceIdQueueIdName = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/name',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the name and description of a queue. At least <code>Name</code> or <code>Description</code> must be provided.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the queue.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description('The description of the queue.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesInstanceIdQueueIdOutboundCallerConfig = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/outbound-caller-config',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      OutboundCallerConfig: v.pipe(
        v.partial(
          v.object({
            OutboundCallerIdName: v.intersect([
              OutboundCallerIdNameSchema,
              v.pipe(v.any(), v.description('The caller ID name.')),
            ]),
            OutboundCallerIdNumberId: v.intersect([
              PhoneNumberIdSchema,
              v.pipe(v.any(), v.description('The caller ID number.')),
            ]),
            OutboundFlowId: v.intersect([
              ContactFlowIdSchema,
              v.pipe(
                v.any(),
                v.description('The outbound whisper flow to be used during an outbound call.'),
              ),
            ]),
          }),
        ),
        v.description('The outbound caller ID name, number, and outbound whisper flow.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesInstanceIdQueueIdStatus = os
  .route({
    method: 'POST',
    path: '/queues/{InstanceId}/{QueueId}/status',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the status of the queue.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      QueueId: v.string(),
      Status: v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description('The status of the queue.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
