import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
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
      'entries?': type(ShieldInformationBarrierSchema).array(),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string').describe(
        'The marker for the start of the next page of results.',
      ),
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
    type({
      id: type('string').describe('The ID of the shield information barrier.'),
      status: type("'pending' | 'disabled'").describe(
        'The desired status for the shield information barrier.',
      ),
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
  .input(type({ shield_information_barrier_id: type('string') }))
  .output(ShieldInformationBarrierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
