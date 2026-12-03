import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      detectors: z
        .array(DeleteDetectorRequestSchema)
        .min(1)
        .meta({ description: 'The list of one or more detectors to be deleted.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectorsDetectorModelNameKeyValues = os
  .route({
    method: 'GET',
    path: '/detectors/{detectorModelName}/keyValues/',
    description: 'Returns information about the specified detector (instance).',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDetectorsDetectorModelName = os
  .route({
    method: 'GET',
    path: '/detectors/{detectorModelName}',
    description: 'Lists detectors (the instances of a detector model).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      detectorModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      stateName: z.string().min(1).max(128).exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListDetectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
