import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(WindowsHostingSchema))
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
    v.object({
      domainName: v.string(),
      domain_name: v.pipe(v.string(), v.description('The Windows hosting domain name.')),
    }),
  )
  .output(WindowsHostingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
