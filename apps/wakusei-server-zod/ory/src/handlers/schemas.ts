import { os } from '@orpc/server'
import * as z from 'zod'
import { IdentitySchemaSchema, IdentitySchemasSchema } from '../components'

export const getSchemas = os
  .route({
    method: 'GET',
    path: '/schemas',
    tags: ['identity'],
    summary: 'Get all Identity Schemas',
    description: 'Returns a list of all identity schemas currently in use.',
    successDescription: 'List Identity JSON Schemas Response',
  })
  .input(
    z.object({
      per_page: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(250n).exactOptional(),
      page_token: z.string().exactOptional(),
    }),
  )
  .output(IdentitySchemasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemasId = os
  .route({
    method: 'GET',
    path: '/schemas/{id}',
    tags: ['identity'],
    summary: 'Get Identity JSON Schema',
    description: 'Return a specific identity schema.',
    successDescription: 'identitySchema',
  })
  .input(z.object({ id: z.string() }))
  .output(IdentitySchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
