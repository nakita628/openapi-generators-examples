import { os } from '@orpc/server'
import { type } from 'arktype'
import { DevicePinnersSchema } from '../components'

export const getEnterprisesEnterpriseIdDevicePinners = os
  .route({
    method: 'GET',
    path: '/enterprises/{enterprise_id}/device_pinners',
    tags: ['Device pinners'],
    summary: 'List enterprise device pins',
    description:
      'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
    successDescription: 'Returns a list of device pins for a given enterprise.',
  })
  .input(
    type({
      enterprise_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'direction?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(DevicePinnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
