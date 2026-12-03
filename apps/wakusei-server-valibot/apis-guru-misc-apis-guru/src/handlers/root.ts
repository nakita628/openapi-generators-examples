import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      provider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['apis.guru'] }),
      ),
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
    v.object({
      provider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['apis.guru'] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(0))), v.minLength(1)) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
