import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNumbers = os
  .route({
    method: 'GET',
    path: '/numbers',
    tags: ['numbers'],
    summary: 'List available SureVoIP Ofcom number allocations for purchase',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersAreacodes = os
  .route({
    method: 'GET',
    path: '/numbers/areacodes',
    tags: ['areacodes'],
    summary: 'Search available numbers by areacode',
    description: 'You can search by area name, area code or filter using both.\n',
  })
  .output(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      name: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
