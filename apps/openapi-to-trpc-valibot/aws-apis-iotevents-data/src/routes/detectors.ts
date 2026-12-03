import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        detectors: v.pipe(
          v.pipe(v.array(DeleteDetectorRequestSchema), v.minLength(1)),
          v.description('The list of one or more detectors to be deleted.'),
        ),
      }),
    )
    .output(BatchDeleteDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectors: t.procedure
    .input(
      v.object({
        detectors: v.pipe(
          v.pipe(v.array(UpdateDetectorRequestSchema), v.minLength(1)),
          v.description(
            'The list of detectors (instances) to update, along with the values to update.',
          ),
        ),
      }),
    )
    .output(BatchUpdateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelNameKeyValues: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        keyValue: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_:]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    )
    .output(DescribeDetectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelName: t.procedure
    .input(
      v.object({
        detectorModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        stateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListDetectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
