import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
      QueueConfigs: v.pipe(
        v.pipe(v.array(RoutingProfileQueueConfigSchema), v.minLength(1), v.maxLength(10)),
        v.description('The queues to associate with this routing profile.'),
      ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The name of the routing profile. Must not be more than 127 characters.'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
        v.description('Description of the routing profile. Must not be more than 250 characters.'),
      ),
      DefaultOutboundQueueId: v.pipe(
        v.string(),
        v.description('The default outbound queue for the routing profile.'),
      ),
      QueueConfigs: v.optional(
        v.pipe(
          v.pipe(v.array(RoutingProfileQueueConfigSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          ),
        ),
      ),
      MediaConcurrencies: v.pipe(
        v.array(MediaConcurrencySchema),
        v.description(
          'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
      QueueReferences: v.pipe(
        v.array(RoutingProfileQueueReferenceSchema),
        v.description('The queues to disassociate from this routing profile.'),
      ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
      QueueConfigs: v.pipe(
        v.pipe(v.array(RoutingProfileQueueConfigSchema), v.minLength(1), v.maxLength(10)),
        v.description(
          'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
        ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
      MediaConcurrencies: v.pipe(
        v.array(MediaConcurrencySchema),
        v.description('The channels that agents can handle in the Contact Control Panel (CCP).'),
      ),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
      DefaultOutboundQueueId: v.pipe(
        v.string(),
        v.description('The identifier for the default outbound queue.'),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      RoutingProfileId: v.string(),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the routing profile. Must not be more than 127 characters.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'The description of the routing profile. Must not be more than 250 characters.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
