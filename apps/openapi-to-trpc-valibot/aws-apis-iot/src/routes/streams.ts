import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStreamsStreamId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamId: t.procedure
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
          v.description(
            'An IAM role that allows the IoT service principal to access your S3 files.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage streams.'),
          ),
        ),
      }),
    )
    .output(CreateStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          nextToken: v.string(),
          isAscendingOrder: v.boolean(),
        }),
      ),
    )
    .output(ListStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
