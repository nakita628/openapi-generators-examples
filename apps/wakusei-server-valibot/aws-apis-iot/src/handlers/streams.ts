import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      streamId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      streamId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
          v.description('A description of the stream.'),
        ),
      ),
      files: v.pipe(
        v.pipe(v.array(StreamFileSchema), v.minLength(1), v.maxLength(50)),
        v.description('The files to stream.'),
      ),
      roleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('An IAM role that allows the IoT service principal to access your S3 files.'),
      ),
      tags: v.optional(
        v.pipe(v.array(TagSchema), v.description('Metadata which can be used to manage streams.')),
      ),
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
    v.object({
      streamId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
          v.description('The description of the stream.'),
        ),
      ),
      files: v.optional(
        v.pipe(
          v.pipe(v.array(StreamFileSchema), v.minLength(1), v.maxLength(50)),
          v.description('The files associated with the stream.'),
        ),
      ),
      roleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'An IAM role that allows the IoT service principal assumes to access your S3 files.',
          ),
        ),
      ),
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
    v.object({
      streamId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      nextToken: v.optional(v.string()),
      isAscendingOrder: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
