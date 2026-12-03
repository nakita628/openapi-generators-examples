import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A description of the stream.'),
      files: type(type(StreamFileSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The files to stream.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('An IAM role that allows the IoT service principal to access your S3 files.'),
      'tags?': type(TagSchema).array().describe('Metadata which can be used to manage streams.'),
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
    type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('The description of the stream.'),
      'files?': type(type(StreamFileSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The files associated with the stream.'),
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'An IAM role that allows the IoT service principal assumes to access your S3 files.',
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
    type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
