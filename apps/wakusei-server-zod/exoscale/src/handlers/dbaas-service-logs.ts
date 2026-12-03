import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'service-name': z.string(),
      limit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(500n))
        .meta({ description: 'How many log entries to receive at most, up to 500 (default: 100)' })
        .exactOptional(),
      'sort-order': EnumSortOrderSchema.exactOptional(),
      offset: z.string().meta({ description: 'Opaque offset identifier' }).exactOptional(),
    }),
  )
  .output(DbaasServiceLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
