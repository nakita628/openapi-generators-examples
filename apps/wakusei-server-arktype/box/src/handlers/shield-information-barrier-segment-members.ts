import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../components'

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
    tags: ['Shield information barrier segment members'],
    summary: 'Get shield information barrier segment member by ID',
    description: 'Retrieves a shield information barrier\nsegment member by its ID.',
    successDescription: 'Returns the shield information barrier segment member object.',
  })
  .input(type({ shield_information_barrier_segment_member_id: type('string') }))
  .output(ShieldInformationBarrierSegmentMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId =
  os
    .route({
      method: 'DELETE',
      path: '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
      tags: ['Shield information barrier segment members'],
      summary: 'Delete shield information barrier segment member by ID',
      description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
      successStatus: 204,
      successDescription:
        'Returns an empty response if the\nsegment member was deleted successfully.',
    })
    .input(type({ shield_information_barrier_segment_member_id: type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldInformationBarrierSegmentMembers = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segment_members',
    tags: ['Shield information barrier segment members'],
    summary: 'List shield information barrier segment members',
    description: 'Lists shield information barrier segment members\nbased on provided segment IDs.',
    successDescription:
      'Returns a paginated list of\nshield information barrier segment member objects.',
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
  .output(ShieldInformationBarrierSegmentMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldInformationBarrierSegmentMembers = os
  .route({
    method: 'POST',
    path: '/shield_information_barrier_segment_members',
    tags: ['Shield information barrier segment members'],
    summary: 'Create shield information barrier segment member',
    description: 'Creates a new shield information barrier segment member.',
    successStatus: 201,
    successDescription: 'Returns a new shield information barrier segment member object.',
  })
  .input(
    type({
      'type?': type("'shield_information_barrier_segment_member'").describe(
        'A type of the shield barrier segment member.',
      ),
      'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
      shield_information_barrier_segment: type({
        'id?': type('string').describe(
          'The ID reference of the\nrequesting shield information barrier segment.',
        ),
        'type?': type("'shield_information_barrier_segment'").describe(
          'The type of the shield barrier segment for this member.',
        ),
      }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
      user: UserBaseSchema.describe('User to which restriction will be applied.'),
    }),
  )
  .output(ShieldInformationBarrierSegmentMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
