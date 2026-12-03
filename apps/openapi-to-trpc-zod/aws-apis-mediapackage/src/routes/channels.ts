import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigureLogsResponseSchema,
  CreateChannelResponseSchema,
  DeleteChannelResponseSchema,
  DescribeChannelResponseSchema,
  ListChannelsResponseSchema,
  RotateChannelCredentialsResponseSchema,
  RotateIngestEndpointCredentialsResponseSchema,
  StringSchema,
  UpdateChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannelsIdConfigureLogs: t.procedure
    .input(
      z.object({
        id: z.string(),
        egressAccessLogs: z
          .object({
            LogGroupName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'Customize the log group name.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure egress access logging.' })
          .exactOptional(),
        ingressAccessLogs: z
          .object({
            LogGroupName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'Customize the log group name.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure ingress access logging.' })
          .exactOptional(),
      }),
    )
    .output(ConfigureLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .meta({ description: 'A short text description of the Channel.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z
          .string()
          .meta({ description: 'A short text description of the Channel.' })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdCredentials: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RotateChannelCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdIngestEndpointsIngestEndpointIdCredentials: t.procedure
    .input(z.object({ id: z.string(), ingest_endpoint_id: z.string() }))
    .output(RotateIngestEndpointCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
