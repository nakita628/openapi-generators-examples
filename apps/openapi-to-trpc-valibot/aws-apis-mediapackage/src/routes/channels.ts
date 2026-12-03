import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.string(),
        egressAccessLogs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LogGroupName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Customize the log group name.')),
                ]),
              }),
            ),
            v.description('Configure egress access logging.'),
          ),
        ),
        ingressAccessLogs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LogGroupName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Customize the log group name.')),
                ]),
              }),
            ),
            v.description('Configure ingress access logging.'),
          ),
        ),
      }),
    )
    .output(ConfigureLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(v.string(), v.description('A short text description of the Channel.')),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('A collection of tags associated with a resource'),
          ),
        ),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('A short text description of the Channel.')),
        ),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdCredentials: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RotateChannelCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdIngestEndpointsIngestEndpointIdCredentials: t.procedure
    .input(v.object({ id: v.string(), ingest_endpoint_id: v.string() }))
    .output(RotateIngestEndpointCredentialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
