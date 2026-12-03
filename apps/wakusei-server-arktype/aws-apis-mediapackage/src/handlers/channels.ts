import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string'),
      'egressAccessLogs?': type({
        'LogGroupName?': type(StringSchema).and(
          type('unknown').describe('Customize the log group name.'),
        ),
      }).describe('Configure egress access logging.'),
      'ingressAccessLogs?': type({
        'LogGroupName?': type(StringSchema).and(
          type('unknown').describe('Customize the log group name.'),
        ),
      }).describe('Configure ingress access logging.'),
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      'description?': type('string').describe('A short text description of the Channel.'),
      id: type('string').describe(
        'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A collection of tags associated with a resource',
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'description?': type('string').describe('A short text description of the Channel.'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string'), ingest_endpoint_id: type('string') }))
  .output(RotateIngestEndpointCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
