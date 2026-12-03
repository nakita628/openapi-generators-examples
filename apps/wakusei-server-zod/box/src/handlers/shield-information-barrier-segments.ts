import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
} from '../components'

export const getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId = os
  .route({
    method: 'GET',
    path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
    tags: ['Shield information barrier segments'],
    summary: 'Get shield information barrier segment with specified ID',
    description: 'Retrieves shield information barrier segment based on provided ID..',
    successDescription: 'Returns the shield information barrier segment object.',
  })
  .input(z.object({ shield_information_barrier_segment_id: z.string() }))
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
    z.object({
      shield_information_barrier_segment_id: z.string(),
      name: z
        .string()
        .regex(/\S+/)
        .meta({
          description: 'The updated name for the shield information barrier segment.',
          examples: ['Investment Banking'],
        })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({
          description: 'The updated description for\nthe shield information barrier segment.',
          examples: [
            "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
          ],
        })
        .exactOptional(),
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
    successDescription: 'Empty body in response.',
  })
  .input(z.object({ shield_information_barrier_segment_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
    z.object({
      shield_information_barrier_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShieldInformationBarrierSegmentsSchema)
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
    z.object({
      shield_information_barrier: ShieldInformationBarrierBaseSchema,
      name: z
        .string()
        .meta({
          description: 'Name of the shield information barrier segment.',
          examples: ['Investment Banking'],
        }),
      description: z
        .string()
        .meta({
          description: 'Description of the shield information barrier segment.',
          examples: [
            "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
          ],
        })
        .exactOptional(),
    }),
  )
  .output(ShieldInformationBarrierSegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
