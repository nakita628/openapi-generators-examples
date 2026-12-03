import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      name: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
