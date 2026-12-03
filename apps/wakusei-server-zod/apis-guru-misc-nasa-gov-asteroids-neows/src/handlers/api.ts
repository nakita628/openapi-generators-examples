import { os } from '@orpc/server'
import * as z from 'zod'
import { ProjectSchema } from '../components'

export const getApi = os
  .route({
    method: 'GET',
    path: '/api',
    description: 'Returns the swagger specification for the API.',
    successDescription: 'Successful response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjectsIdFormat = os
  .route({
    method: 'GET',
    path: '/api/projects/{id}{.format}',
    description: 'Returns information about a specific technology project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      '.format': z.string(),
      format: z.enum(['json', 'xml']).default('xml'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProjectsFormat = os
  .route({
    method: 'GET',
    path: '/api/projects{.format}',
    description: 'Returns a list of available technology project IDs.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '.format': z.string(),
      updatedSince: z.iso.date(),
      format: z.enum(['json', 'xml']).default('json'),
    }),
  )
  .output(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      lastUpdated: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
