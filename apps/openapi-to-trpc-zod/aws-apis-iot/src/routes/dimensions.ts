import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDimensionResponseSchema,
  DeleteDimensionResponseSchema,
  DescribeDimensionResponseSchema,
  DimensionStringValueSchema,
  ListDimensionsResponseSchema,
  TagSchema,
  UpdateDimensionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dimensionsRouter = t.router({
  getDimensionsName: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeDimensionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDimensionsName: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        type: z
          .literal('TOPIC_FILTER')
          .meta({
            description:
              'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
          }),
        stringValues: z
          .array(DimensionStringValueSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the dimension.' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          }),
      }),
    )
    .output(CreateDimensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDimensionsName: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteDimensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDimensionsName: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        stringValues: z
          .array(DimensionStringValueSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
          }),
      }),
    )
    .output(UpdateDimensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDimensions: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListDimensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
