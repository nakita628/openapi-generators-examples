import { os } from '@orpc/server'
import * as z from 'zod'
import { ShieldInformationBarrierSchema } from '../components'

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
  .output(
    z.object({
      entries: z.array(ShieldInformationBarrierSchema).exactOptional(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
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
  .input(ShieldInformationBarrierSchema)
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

export const getShieldInformationBarriersShieldInformationBarrierId = os
  .route({
    method: 'GET',
    path: '/shield_information_barriers/{shield_information_barrier_id}',
    tags: ['Shield information barriers'],
    summary: 'Get shield information barrier with specified ID',
    description: 'Get shield information barrier based on provided ID..',
    successDescription: 'Returns the shield information barrier object.',
  })
  .input(z.object({ shield_information_barrier_id: z.string() }))
  .output(ShieldInformationBarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
