import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ProjectSchema } from './components'

export const contract = {
  getApi: oc.route({
    method: 'GET',
    path: '/api',
    description: 'Returns the swagger specification for the API.',
    successDescription: 'Successful response',
  }),
  getApiProjectsIdFormat: oc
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
    .output(ProjectSchema),
  getApiProjectsFormat: oc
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
    ),
}
