import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The queues to associate with this routing profile.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoutingProfilesInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({
            description:
              'Description of the routing profile. Must not be more than 250 characters.',
          }),
        DefaultOutboundQueueId: z
          .string()
          .meta({ description: 'The default outbound queue for the routing profile.' }),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          })
          .exactOptional(),
        MediaConcurrencies: z
          .array(MediaConcurrencySchema)
          .meta({
            description:
              'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRoutingProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingProfilesInstanceIdRoutingProfileId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }))
    .output(DescribeRoutingProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueues: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        QueueReferences: z
          .array(RoutingProfileQueueReferenceSchema)
          .meta({ description: 'The queues to disassociate from this routing profile.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingProfilesInstanceIdRoutingProfileIdQueues: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRoutingProfileQueuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdQueues: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdConcurrency: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        MediaConcurrencies: z
          .array(MediaConcurrencySchema)
          .meta({
            description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueue: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        DefaultOutboundQueueId: z
          .string()
          .meta({ description: 'The identifier for the default outbound queue.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingProfilesInstanceIdRoutingProfileIdName: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({
            description:
              'The description of the routing profile. Must not be more than 250 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
