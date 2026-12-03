import { os } from '@orpc/server'
import * as z from 'zod'
import { APIsSchema } from '../components'

export const getProviderJson = os
  .route({
    method: 'GET',
    path: '/{provider}.json',
    tags: ['APIs'],
    summary: 'List all APIs for a particular provider',
    description:
      'List all APIs in the directory for a particular providerName\nReturns links to the individual API entry for each API.\n',
  })
  .input(
    z.object({
      provider: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['apis.guru'] }),
    }),
  )
  .output(APIsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProviderServicesJson = os
  .route({
    method: 'GET',
    path: '/{provider}/services.json',
    tags: ['APIs'],
    summary: 'List all serviceNames for a particular provider',
    description: 'List all serviceNames in the directory for a particular providerName\n',
  })
  .input(
    z.object({
      provider: z
        .string()
        .min(1)
        .max(255)
        .meta({ examples: ['apis.guru'] }),
    }),
  )
  .output(z.object({ data: z.array(z.string().min(0)).min(1).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
