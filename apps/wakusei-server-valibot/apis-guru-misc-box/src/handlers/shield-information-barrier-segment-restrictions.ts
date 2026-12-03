import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(
    v.partial(
      v.object({
        entries: v.array(ShieldInformationBarrierSegmentRestrictionSchema),
        limit: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
          ),
          v.metadata({ examples: [1000] }),
        ),
        next_marker: v.pipe(
          v.string(),
          v.description('The marker for the start of the next page of results.'),
          v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
        ),
      }),
    ),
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
    v.object({
      restricted_segment: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The ID reference of the restricted\nshield information barrier segment.',
              ),
              v.metadata({ examples: ['1910967'] }),
            ),
            type: v.pipe(
              v.literal('shield_information_barrier_segment'),
              v.description('The type of the restricted shield\ninformation barrier segment.'),
              v.metadata({ examples: ['shield_information_barrier_segment'] }),
            ),
          }),
        ),
        v.description('The `type` and `id` of the restricted\nshield information barrier segment.'),
      ),
      shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
      shield_information_barrier_segment: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The ID reference of the requesting\nshield information barrier segment.',
              ),
              v.metadata({ examples: ['1910967'] }),
            ),
            type: v.pipe(
              v.literal('shield_information_barrier_segment'),
              v.description('The type of the shield barrier segment for this member.'),
              v.metadata({ examples: ['shield_information_barrier_segment'] }),
            ),
          }),
        ),
        v.description('The `type` and `id` of the requested\nshield information barrier segment.'),
      ),
      type: v.pipe(
        v.literal('shield_information_barrier_segment_restriction'),
        v.description('The type of the shield barrier segment\nrestriction for this member.'),
        v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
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
    .input(v.object({ shield_information_barrier_segment_restriction_id: v.string() }))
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
    .input(v.object({ shield_information_barrier_segment_restriction_id: v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
