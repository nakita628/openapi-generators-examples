import { os } from '@orpc/server'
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

export const putChannelsIdConfigureLogs = os
  .route({
    method: 'PUT',
    path: '/channels/{id}/configure_logs',
    description: "Changes the Channel's properities to configure log subscription",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    description: 'Returns a collection of Channels.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannels = os
  .route({
    method: 'POST',
    path: '/channels',
    description: 'Creates a new Channel.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsId = os
  .route({
    method: 'GET',
    path: '/channels/{id}',
    description: 'Gets details about a Channel.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DescribeChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsId = os
  .route({
    method: 'PUT',
    path: '/channels/{id}',
    description: 'Updates an existing Channel.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('A short text description of the Channel.')),
      ),
    }),
  )
  .output(UpdateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsId = os
  .route({
    method: 'DELETE',
    path: '/channels/{id}',
    description: 'Deletes an existing Channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsIdCredentials = os
  .route({
    method: 'PUT',
    path: '/channels/{id}/credentials',
    description:
      "Changes the Channel's first IngestEndpoint's username and password. WARNING - This API is deprecated. Please use RotateIngestEndpointCredentials instead",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(RotateChannelCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelsIdIngestEndpointsIngestEndpointIdCredentials = os
  .route({
    method: 'PUT',
    path: '/channels/{id}/ingest_endpoints/{ingest_endpoint_id}/credentials',
    description:
      "Rotate the IngestEndpoint's username and password, as specified by the IngestEndpoint's id.",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), ingest_endpoint_id: v.string() }))
  .output(RotateIngestEndpointCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
