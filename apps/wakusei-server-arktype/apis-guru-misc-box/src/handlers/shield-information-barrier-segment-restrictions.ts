import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
} from '../components'

export const getShieldInformationBarrierSegmentRestrictions = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segment_restrictions',
    tags: ['Shield information barrier segment restrictions'],
    summary: 'List shield information barrier segment restrictions',
    description:
      'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
    successDescription:
      'Returns a paginated list of\nshield information barrier segment restriction objects.',
  })
  .input(
    type({
      shield_information_barrier_segment_id: type('string'),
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
      'entries?': type(ShieldInformationBarrierSegmentRestrictionSchema).array(),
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

export const postShieldInformationBarrierSegmentRestrictions = os
  .route({
    method: 'POST',
    path: '/shield_information_barrier_segment_restrictions',
    tags: ['Shield information barrier segment restrictions'],
    summary: 'Create shield information barrier segment restriction',
    description: 'Creates a shield information barrier\nsegment restriction object.',
    successStatus: 201,
    successDescription:
      'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
  })
  .input(
    type({
      restricted_segment: type({
        'id?': type('string').describe(
          'The ID reference of the restricted\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the restricted shield\ninformation barrier segment.',
        ),
      }).describe('The `type` and `id` of the restricted\nshield information barrier segment.'),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      shield_information_barrier_segment: type({
        'id?': type('string').describe(
          'The ID reference of the requesting\nshield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield barrier segment for this member.',
        ),
      }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
      type: type("'shield_information_barrier_segment_restriction'").describe(
        'The type of the shield barrier segment\nrestriction for this member.',
      ),
    }),
  )
  .output(ShieldInformationBarrierSegmentRestrictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId =
  os
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
      tags: ['Shield information barrier segment restrictions'],
      summary: 'Get shield information barrier segment restriction by ID',
      description:
        'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
      successDescription: 'Returns the shield information barrier segment\nrestriction object.',
    })
    .input(type({ shield_information_barrier_segment_restriction_id: type('string') }))
    .output(ShieldInformationBarrierSegmentRestrictionSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId =
  os
    .route({
      method: 'DELETE',
      path: '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
      tags: ['Shield information barrier segment restrictions'],
      summary: 'Delete shield information barrier segment restriction by ID',
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      successStatus: 204,
      successDescription: 'Empty body in response',
    })
    .input(type({ shield_information_barrier_segment_restriction_id: type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
