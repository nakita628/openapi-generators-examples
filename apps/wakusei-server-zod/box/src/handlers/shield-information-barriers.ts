import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EnterpriseBaseSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarriersSchema,
} from '../components'

export const getShieldInformationBarriersShieldInformationBarrierId = os
  .route({
    method: 'GET',
    path: '/shield_information_barriers/{shield_information_barrier_id}',
    tags: ['Shield information barriers'],
    summary: 'Get shield information barrier with specified ID',
    description: 'Get shield information barrier based on provided ID.',
    successDescription: 'Returns the shield information barrier object.',
  })
  .input(z.object({ shield_information_barrier_id: z.string() }))
  .output(ShieldInformationBarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldInformationBarriersChangeStatus = os
  .route({
    method: 'POST',
    path: '/shield_information_barriers/change_status',
    tags: ['Shield information barriers'],
    summary: 'Add changed status of shield information barrier with specified ID',
    description: 'Change status of shield information barrier with the specified ID.',
    successDescription: 'Returns the updated shield information barrier object.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({ description: 'The ID of the shield information barrier.', examples: ['1910967'] }),
      status: z
        .enum(['pending', 'disabled'])
        .meta({
          description: 'The desired status for the shield information barrier.',
          examples: ['pending'],
        }),
    }),
  )
  .output(ShieldInformationBarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldInformationBarriers = os
  .route({
    method: 'GET',
    path: '/shield_information_barriers',
    tags: ['Shield information barriers'],
    summary: 'List shield information barriers',
    description:
      'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
    successDescription:
      'Returns a paginated list of\nshield information barrier objects,\nempty list if currently no barrier.',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShieldInformationBarriersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldInformationBarriers = os
  .route({
    method: 'POST',
    path: '/shield_information_barriers',
    tags: ['Shield information barriers'],
    summary: 'Create shield information barrier',
    description:
      'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
    successStatus: 201,
    successDescription: 'Returns a new shield information barrier object.',
  })
  .input(
    z.object({
      enterprise: EnterpriseBaseSchema.meta({
        description: 'The `type` and `id` of enterprise this barrier is under.',
      }),
    }),
  )
  .output(ShieldInformationBarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
