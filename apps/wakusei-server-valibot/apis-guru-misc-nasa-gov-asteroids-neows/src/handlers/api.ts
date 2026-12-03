import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '.format': v.string(),
      format: v.optional(v.picklist(['json', 'xml']), 'xml'),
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
    v.object({
      '.format': v.string(),
      updatedSince: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml']), 'json'),
    }),
  )
  .output(
    v.partial(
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
        lastUpdated: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
