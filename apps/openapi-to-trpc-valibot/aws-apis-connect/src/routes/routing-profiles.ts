import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const routingProfilesRouter = t.router({
  postRoutingProfilesInstanceIdRoutingProfileIdAssociateQueues: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoutingProfilesInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the routing profile. Must not be more than 127 characters.'),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'Description of the routing profile. Must not be more than 250 characters.',
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingProfilesInstanceIdRoutingProfileId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        RoutingProfileId: v.string(),
      }),
    )
    .output(DescribeRoutingProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueues: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingProfilesInstanceIdRoutingProfileIdQueues: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        RoutingProfileId: v.string(),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRoutingProfileQueuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdQueues: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdConcurrency: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueue: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
