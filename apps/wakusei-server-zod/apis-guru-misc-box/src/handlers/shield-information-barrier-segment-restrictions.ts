import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      shield_information_barrier_segment_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(
    z.object({
      entries: z.array(ShieldInformationBarrierSegmentRestrictionSchema).exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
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
    z.object({
      restricted_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the restricted\nshield information barrier segment.',
              examples: ['1910967'],
            })
            .exactOptional(),
          type: z
            .literal('shield_information_barrier_segment')
            .meta({
              description: 'The type of the restricted shield\ninformation barrier segment.',
              examples: ['shield_information_barrier_segment'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The `type` and `id` of the restricted\nshield information barrier segment.',
        }),
      shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
      shield_information_barrier_segment: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID reference of the requesting\nshield information barrier segment.',
              examples: ['1910967'],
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
          description: 'The `type` and `id` of the requested\nshield information barrier segment.',
        }),
      type: z
        .literal('shield_information_barrier_segment_restriction')
        .meta({
          description: 'The type of the shield barrier segment\nrestriction for this member.',
          examples: ['shield_information_barrier_segment_restriction'],
        }),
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
    .input(z.object({ shield_information_barrier_segment_restriction_id: z.string() }))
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
    .input(z.object({ shield_information_barrier_segment_restriction_id: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
