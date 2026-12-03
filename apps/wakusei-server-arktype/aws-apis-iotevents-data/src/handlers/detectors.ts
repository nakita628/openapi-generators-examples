import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      detectors: type(type(DeleteDetectorRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The list of one or more detectors to be deleted.'),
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
    type({
      detectors: type(type(UpdateDetectorRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The list of detectors (instances) to update, along with the values to update.'),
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
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'keyValue?': type('string')
        .and(/^[a-zA-Z0-9\-_:]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      detectorModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'stateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListDetectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
