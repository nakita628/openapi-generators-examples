import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      provider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['apis.guru'] }),
      ),
      api: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['2.1.0'] }),
      ),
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
    v.object({
      provider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['apis.guru'] }),
      ),
      service: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['graph'] }),
      ),
      api: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['2.1.0'] }),
      ),
    }),
  )
  .output(APISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
