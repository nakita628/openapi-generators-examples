import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateStreamResponseSchema,
  DeleteStreamResponseSchema,
  DescribeStreamResponseSchema,
  ListStreamsResponseSchema,
  StreamFileSchema,
  TagSchema,
  UpdateStreamResponseSchema,
} from '../components'

export const getStreamsStreamId = os
  .route({
    method: 'GET',
    path: '/streams/{streamId}',
    description:
      '<p>Gets information about a stream.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeStream</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      streamId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(DescribeStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStreamsStreamId = os
  .route({
    method: 'POST',
    path: '/streams/{streamId}',
    description:
      '<p>Creates a stream for delivering one or more large files in chunks over MQTT. A stream transports data bytes in chunks or blocks packaged as MQTT messages from a source like S3. You can have one or more files associated with a stream.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateStream</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      streamId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
      description: z
        .string()
        .regex(/[^\p{C}]+/u)
        .max(2028)
        .meta({ description: 'A description of the stream.' })
        .exactOptional(),
      files: z.array(StreamFileSchema).min(1).max(50).meta({ description: 'The files to stream.' }),
      roleArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description: 'An IAM role that allows the IoT service principal to access your S3 files.',
        }),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata which can be used to manage streams.' })
        .exactOptional(),
    }),
  )
  .output(CreateStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStreamsStreamId = os
  .route({
    method: 'PUT',
    path: '/streams/{streamId}',
    description:
      '<p>Updates an existing stream. The stream version will be incremented by one.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateStream</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      streamId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
      description: z
        .string()
        .regex(/[^\p{C}]+/u)
        .max(2028)
        .meta({ description: 'The description of the stream.' })
        .exactOptional(),
      files: z
        .array(StreamFileSchema)
        .min(1)
        .max(50)
        .meta({ description: 'The files associated with the stream.' })
        .exactOptional(),
      roleArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({
          description:
            'An IAM role that allows the IoT service principal assumes to access your S3 files.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStreamsStreamId = os
  .route({
    method: 'DELETE',
    path: '/streams/{streamId}',
    description:
      '<p>Deletes a stream.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteStream</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      streamId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(DeleteStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreams = os
  .route({
    method: 'GET',
    path: '/streams',
    description:
      '<p>Lists all of the streams in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListStreams</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      isAscendingOrder: z.stringbool().exactOptional(),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
