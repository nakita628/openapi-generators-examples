import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  UserBaseSchema,
} from '../components'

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
    z.object({
      shield_information_barrier_segment_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(
    z.object({
      entries: z.array(ShieldInformationBarrierSegmentMemberSchema).exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
          examples: [1000],
        })
        .exactOptional(),
      next_marker: z
        .string()
        .meta({
          description: 'The marker for the start of the next page of results.',
          examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldInformationBarrierSegmentMembers = os
  .route({
    method: 'POST',
    path: '/shield_information_barrier_segment_members',
    tags: ['Shield information barrier segment members'],
    summary: 'Create shield information barrier segment member',
    description: 'Creates a new shield information barrier segment member.',
    successStatus: 201,
    successDescription: 'Returns a new shield information barrier segment Member object.',
  })
  .input(
    z.object({
      shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
      shield_information_barrier_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the\nrequesting shield information barrier segment.',
              examples: ['432554'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the shield barrier segment for this member.',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the\nrequested shield information barrier segment.',
        }),
      type: z
        .literal('shield_information_barrier_segment_member')
        .meta({
          description: '-| A type of the shield barrier segment member.',
          examples: ['shield_information_barrier_segment_member'],
        })
        .exactOptional(),
      user: z.intersection(
        UserBaseSchema,
        z
          .any()
          .meta({
            description:
              'The `type` and `id` of the requested shield information barrier segment Member.',
          }),
      ),
    }),
  )
  .output(ShieldInformationBarrierSegmentMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
    tags: ['Shield information barrier segment members'],
    summary: 'Get shield information barrier segment member by ID',
    description: 'Retrieves a shield information barrier\nsegment member by its ID.',
    successDescription: 'Returns the shield information barrier segment member object.',
  })
  .input(z.object({ shield_information_barrier_segment_member_id: z.string() }))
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
    .input(z.object({ shield_information_barrier_segment_member_id: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
