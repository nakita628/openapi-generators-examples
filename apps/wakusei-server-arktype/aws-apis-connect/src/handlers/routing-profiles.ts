import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateRoutingProfileResponseSchema,
  DescribeRoutingProfileResponseSchema,
  ListRoutingProfileQueuesResponseSchema,
  MediaConcurrencySchema,
  RoutingProfileQueueConfigSchema,
  RoutingProfileQueueReferenceSchema,
  TagValueSchema,
} from '../components'

export const postRoutingProfilesInstanceIdRoutingProfileIdAssociateQueues = os
  .route({
    method: 'POST',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues',
    description: 'Associates a set of queues with a routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
      QueueConfigs: type(type(RoutingProfileQueueConfigSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The queues to associate with this routing profile.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRoutingProfilesInstanceId = os
  .route({
    method: 'PUT',
    path: '/routing-profiles/{InstanceId}',
    description: 'Creates a new routing profile.',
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
        .describe('The name of the routing profile. Must not be more than 127 characters.'),
      Description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('Description of the routing profile. Must not be more than 250 characters.'),
      DefaultOutboundQueueId: type('string').describe(
        'The default outbound queue for the routing profile.',
      ),
      'QueueConfigs?': type(type(RoutingProfileQueueConfigSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
        ),
      MediaConcurrencies: type(MediaConcurrencySchema)
        .array()
        .describe(
          'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    }),
  )
  .output(CreateRoutingProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoutingProfilesInstanceIdRoutingProfileId = os
  .route({
    method: 'GET',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}',
    description: 'Describes the specified routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
    }),
  )
  .output(DescribeRoutingProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueues = os
  .route({
    method: 'POST',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues',
    description: 'Disassociates a set of queues from a routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
      QueueReferences: type(RoutingProfileQueueReferenceSchema)
        .array()
        .describe('The queues to disassociate from this routing profile.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoutingProfilesInstanceIdRoutingProfileIdQueues = os
  .route({
    method: 'GET',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
    description: 'Lists the queues associated with a routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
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
  .output(ListRoutingProfileQueuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutingProfilesInstanceIdRoutingProfileIdQueues = os
  .route({
    method: 'POST',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
    description: 'Updates the properties associated with a set of queues for a routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
      QueueConfigs: type(type(RoutingProfileQueueConfigSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutingProfilesInstanceIdRoutingProfileIdConcurrency = os
  .route({
    method: 'POST',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency',
    description:
      'Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
      MediaConcurrencies: type(MediaConcurrencySchema)
        .array()
        .describe('The channels that agents can handle in the Contact Control Panel (CCP).'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueue = os
  .route({
    method: 'POST',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue',
    description: 'Updates the default outbound queue of a routing profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
      DefaultOutboundQueueId: type('string').describe(
        'The identifier for the default outbound queue.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutingProfilesInstanceIdRoutingProfileIdName = os
  .route({
    method: 'POST',
    path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/name',
    description:
      'Updates the name and description of a routing profile. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      RoutingProfileId: type('string'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe('The name of the routing profile. Must not be more than 127 characters.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('The description of the routing profile. Must not be more than 250 characters.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
