import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      QuickConnectIds: type(type(QuickConnectIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The quick connects to associate with this queue.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the queue.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the queue.'),
      'OutboundCallerConfig?': type({
        'OutboundCallerIdName?': type(OutboundCallerIdNameSchema).and(
          type('unknown').describe('The caller ID name.'),
        ),
        'OutboundCallerIdNumberId?': type(PhoneNumberIdSchema).and(
          type('unknown').describe('The caller ID number.'),
        ),
        'OutboundFlowId?': type(ContactFlowIdSchema).and(
          type('unknown').describe('The outbound whisper flow to be used during an outbound call.'),
        ),
      }).describe('The outbound caller ID name, number, and outbound whisper flow.'),
      HoursOfOperationId: type('string').describe('The identifier for the hours of operation.'),
      'MaxContacts?': type('number.integer >= 0').describe(
        'The maximum number of contacts that can be in the queue before it is considered full.',
      ),
      'QuickConnectIds?': type(type(QuickConnectIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The quick connects available to agents who are working the queue.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      QuickConnectIds: type(type(QuickConnectIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The quick connects to disassociate from the queue.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      HoursOfOperationId: type('string').describe('The identifier for the hours of operation.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      'MaxContacts?': type('number.integer >= 0').describe(
        'The maximum number of contacts that can be in the queue before it is considered full.',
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the queue.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the queue.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      OutboundCallerConfig: type({
        'OutboundCallerIdName?': type(OutboundCallerIdNameSchema).and(
          type('unknown').describe('The caller ID name.'),
        ),
        'OutboundCallerIdNumberId?': type(PhoneNumberIdSchema).and(
          type('unknown').describe('The caller ID number.'),
        ),
        'OutboundFlowId?': type(ContactFlowIdSchema).and(
          type('unknown').describe('The outbound whisper flow to be used during an outbound call.'),
        ),
      }).describe('The outbound caller ID name, number, and outbound whisper flow.'),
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
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      QueueId: type('string'),
      Status: type("'ENABLED' | 'DISABLED'").describe('The status of the queue.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
