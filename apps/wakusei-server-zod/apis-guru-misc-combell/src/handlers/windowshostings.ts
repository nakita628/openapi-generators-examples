import { os } from '@orpc/server'
import * as z from 'zod'
import { WindowsHostingDetailSchema, WindowsHostingSchema } from '../components'

export const getWindowshostings = os
  .route({
    method: 'GET',
    path: '/windowshostings',
    tags: ['Windows hostings'],
    summary: 'Overview of windows hostings',
    successDescription: 'Success',
  })
  .input(
    z.object({
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The number of items to skip in the resultset.' })
        .exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(WindowsHostingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWindowshostingsDomainName = os
  .route({
    method: 'GET',
    path: '/windowshostings/{domainName}',
    tags: ['Windows hostings'],
    summary: 'Windows hosting detail',
    successDescription: 'Success',
  })
  .input(
    z.object({
      domainName: z.string(),
      domain_name: z.string().meta({ description: 'The Windows hosting domain name.' }),
    }),
  )
  .output(WindowsHostingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
