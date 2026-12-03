import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPlusModels = os
  .route({
    method: 'GET',
    path: '/plus/models',
    tags: ['App'],
    summary: 'Plusmodels',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      filterByCurrentModelDetector: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlusValidate = os
  .route({
    method: 'POST',
    path: '/plus/validate',
    tags: ['App'],
    summary: 'Validate Plus Key',
    description:
      '**Access:** Admin role required.\n\nValidate the configured Frigate+ API key with the Frigate+ server.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
