import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchDeleteDetectorResponseSchema,
  BatchUpdateDetectorResponseSchema,
  DeleteDetectorRequestSchema,
  DescribeDetectorResponseSchema,
  ListDetectorsResponseSchema,
  UpdateDetectorRequestSchema,
} from '../components'

const t = initTRPC.create()

export const detectorsRouter = t.router({
  postDetectorsDelete: t.procedure
    .input(
      z.object({
        detectors: z
          .array(DeleteDetectorRequestSchema)
          .min(1)
          .meta({ description: 'The list of one or more detectors to be deleted.' }),
      }),
    )
    .output(BatchDeleteDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectors: t.procedure
    .input(
      z.object({
        detectors: z
          .array(UpdateDetectorRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of detectors (instances) to update, along with the values to update.',
          }),
      }),
    )
    .output(BatchUpdateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelNameKeyValues: t.procedure
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        keyValue: z
          .string()
          .regex(/^[a-zA-Z0-9\-_:]+$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(DescribeDetectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelName: t.procedure
    .input(
      z.object({
        detectorModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        stateName: z.string().min(1).max(128).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListDetectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
