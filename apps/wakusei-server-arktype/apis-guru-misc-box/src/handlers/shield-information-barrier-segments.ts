import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
} from '../components'

export const getShieldInformationBarrierSegments = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segments',
    tags: ['Shield information barrier segments'],
    summary: 'List shield information barrier segments',
    description:
      'Retrieves a list of shield information barrier segment objects\nfor the specified Information Barrier ID.',
    successDescription: 'Returns a paginated list of shield information barrier segment objects.',
  })
  .input(
    type({
      shield_information_barrier_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(
    type({
      'entries?': type(ShieldInformationBarrierSegmentSchema).array(),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldInformationBarrierSegments = os
  .route({
    method: 'POST',
    path: '/shield_information_barrier_segments',
    tags: ['Shield information barrier segments'],
    summary: 'Create shield information barrier segment',
    description: 'Creates a shield information barrier segment.',
    successStatus: 201,
    successDescription: 'Returns a new shield information barrier segment object.',
  })
  .input(
    type({
      'description?': type('string').describe(
        'Description of the shield information barrier segment',
      ),
      name: type('string').describe('Name of the shield information barrier segment'),
      shield_information_barrier: ShieldInformationBarrierBaseSchema,
    }),
  )
  .output(ShieldInformationBarrierSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    tags: ['Shield information barrier segments'],
    summary: 'Get shield information barrier segment with specified ID',
    description: 'Retrieves shield information barrier segment based on provided ID..',
    successDescription: 'Returns the shield information barrier segment object.',
  })
  .input(type({ shield_information_barrier_segment_id: type('string') }))
  .output(ShieldInformationBarrierSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId = os
  .route({
    method: 'PUT',
    path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    tags: ['Shield information barrier segments'],
    summary: 'Update shield information barrier segment with specified ID',
    description: 'Updates the shield information barrier segment based on provided ID..',
    successDescription: 'Returns the updated shield information barrier segment object.',
  })
  .input(
    type({
      shield_information_barrier_segment_id: type('string'),
      'description?': type('string | null').describe(
        'The updated description for\nthe shield information barrier segment.',
      ),
      'name?': type('string')
        .and(/\S+/)
        .describe('The updated name for the shield information barrier segment.'),
    }),
  )
  .output(ShieldInformationBarrierSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId = os
  .route({
    method: 'DELETE',
    path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    tags: ['Shield information barrier segments'],
    summary: 'Delete shield information barrier segment',
    description: 'Deletes the shield information barrier segment\nbased on provided ID.',
    successStatus: 204,
    successDescription: 'Empty body in response',
  })
  .input(type({ shield_information_barrier_segment_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
