import { os } from '@orpc/server'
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

export const putChannelsIdConfigureLogs = os
  .route({
    method: 'PUT',
    path: '/channels/{id}/configure_logs',
    description: "Changes the Channel's properities to configure log subscription",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    description: 'Returns a collection of Channels.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsId = os
  .route({
    method: 'GET',
    path: '/channels/{id}',
    description: 'Gets details about a Channel.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      description: z
        .string()
        .meta({ description: 'A short text description of the Channel.' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), ingest_endpoint_id: z.string() }))
  .output(RotateIngestEndpointCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
