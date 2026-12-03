import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
