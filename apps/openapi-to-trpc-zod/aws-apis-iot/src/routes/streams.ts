import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStreamsStreamId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamId: t.procedure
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
        files: z
          .array(StreamFileSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The files to stream.' }),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'An IAM role that allows the IoT service principal to access your S3 files.',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage streams.' })
          .exactOptional(),
      }),
    )
    .output(CreateStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
