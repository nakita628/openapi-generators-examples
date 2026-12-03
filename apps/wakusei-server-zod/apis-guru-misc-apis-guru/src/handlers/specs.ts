import { os } from '@orpc/server'
import * as z from 'zod'
import { APISchema } from '../components'

export const getSpecsProviderApiJson = os
  .route({
    method: 'GET',
    path: '/specs/{provider}/{api}.json',
    tags: ['APIs'],
    summary: 'Retrieve one version of a particular API',
    description:
      'Returns the API entry for one specific version of an API where there is no serviceName.',
  })
  .input(
    z.object({
      provider: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['apis.guru'] }),
      api: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['2.1.0'] }),
    }),
  )
  .output(APISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpecsProviderServiceApiJson = os
  .route({
    method: 'GET',
    path: '/specs/{provider}/{service}/{api}.json',
    tags: ['APIs'],
    summary: 'Retrieve one version of a particular API with a serviceName.',
    description:
      'Returns the API entry for one specific version of an API where there is a serviceName.',
  })
  .input(
    z.object({
      provider: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['apis.guru'] }),
      service: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['graph'] }),
      api: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['2.1.0'] }),
    }),
  )
  .output(APISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
