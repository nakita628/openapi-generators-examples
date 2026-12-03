import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

export const postDbaasServiceLogsServiceName = os
  .route({
    method: 'POST',
    path: '/dbaas-service-logs/{service-name}',
    tags: ['dbaas'],
    summary: 'Get logs of DBaaS service',
    description: 'Get logs of DBaaS service',
    successDescription: '200',
  })
  .input(
    v.object({
      'service-name': v.string(),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          v.description('How many log entries to receive at most, up to 500 (default: 100)'),
        ),
      ),
      'sort-order': v.optional(EnumSortOrderSchema),
      offset: v.optional(v.pipe(v.string(), v.description('Opaque offset identifier'))),
    }),
  )
  .output(DbaasServiceLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
