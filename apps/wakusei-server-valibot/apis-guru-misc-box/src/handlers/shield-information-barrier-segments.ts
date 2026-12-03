import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      shield_information_barrier_id: v.string(),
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
        entries: v.array(ShieldInformationBarrierSegmentSchema),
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
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the shield information barrier segment'),
          v.metadata({
            examples: [
              "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the shield information barrier segment'),
        v.metadata({ examples: ['Investment Banking'] }),
      ),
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
  .input(v.object({ shield_information_barrier_segment_id: v.string() }))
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
    v.object({
      shield_information_barrier_segment_id: v.string(),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The updated description for\nthe shield information barrier segment.'),
          v.metadata({
            examples: [
              "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S+/)),
          v.description('The updated name for the shield information barrier segment.'),
          v.metadata({ examples: ['Investment Banking'] }),
        ),
      ),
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
  .input(v.object({ shield_information_barrier_segment_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
