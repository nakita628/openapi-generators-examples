import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchDeleteDetectorResponseSchema,
  BatchUpdateDetectorResponseSchema,
  DeleteDetectorRequestSchema,
  DescribeDetectorResponseSchema,
  ListDetectorsResponseSchema,
  UpdateDetectorRequestSchema,
} from '../components'

export const postDetectorsDelete = os
  .route({
    method: 'POST',
    path: '/detectors/delete',
    description:
      'Deletes one or more detectors that were created. When a detector is deleted, its state will be cleared and the detector will be removed from the list of detectors. The deleted detector will no longer appear if referenced in the <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_ListDetectors.html">ListDetectors</a> API call.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      detectors: v.pipe(
        v.pipe(v.array(DeleteDetectorRequestSchema), v.minLength(1)),
        v.description('The list of one or more detectors to be deleted.'),
      ),
    }),
  )
  .output(BatchDeleteDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDetectors = os
  .route({
    method: 'POST',
    path: '/detectors',
    description:
      'Updates the state, variable values, and timer settings of one or more detectors (instances) of a specified detector model.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectorsDetectorModelNameKeyValues = os
  .route({
    method: 'GET',
    path: '/detectors/{detectorModelName}/keyValues/',
    description: 'Returns information about the specified detector (instance).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      detectorModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      keyValue: v.optional(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_:]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
    }),
  )
  .output(DescribeDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectorsDetectorModelName = os
  .route({
    method: 'GET',
    path: '/detectors/{detectorModelName}',
    description: 'Lists detectors (the instances of a detector model).',
    successDescription: 'Success',
  })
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
    }),
  )
  .output(ListDetectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
