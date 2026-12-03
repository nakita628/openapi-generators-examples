import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ shield_information_barrier_segment_member_id: v.string() }))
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
    .input(v.object({ shield_information_barrier_segment_member_id: v.string() }))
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
    v.object({
      shield_information_barrier_segment_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
    v.object({
      type: v.optional(
        v.pipe(
          v.literal('shield_information_barrier_segment_member'),
          v.description('A type of the shield barrier segment member.'),
          v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
        ),
      ),
      shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
      shield_information_barrier_segment: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The ID reference of the\nrequesting shield information barrier segment.',
              ),
              v.metadata({ examples: ['432554'] }),
            ),
            type: v.pipe(
              v.literal('shield_information_barrier_segment'),
              v.description('The type of the shield barrier segment for this member.'),
              v.metadata({ examples: ['shield_information_barrier_segment'] }),
            ),
          }),
        ),
        v.description('The `type` and `id` of the\nrequested shield information barrier segment.'),
      ),
      user: v.pipe(UserBaseSchema, v.description('User to which restriction will be applied.')),
    }),
  )
  .output(ShieldInformationBarrierSegmentMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
