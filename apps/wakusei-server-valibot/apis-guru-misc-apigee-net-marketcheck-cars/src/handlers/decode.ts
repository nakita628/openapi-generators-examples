import { os } from '@orpc/server'
import * as v from 'valibot'
import { BuildSchema, NeoVINSchema } from '../components'

export const getDecodeCarEpiVinSpecs = os
  .route({
    method: 'GET',
    path: '/decode/car/epi/{vin}/specs',
    tags: ['VIN Decoder API'],
    summary: 'EPI VIN Decoder',
    description:
      "Get the basic information on specifications for a car identified by a valid VIN from EPI's decoder",
    successDescription: 'Basic sepcifications details about the car',
  })
  .input(
    v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)), api_key: v.optional(v.string()) }),
  )
  .output(BuildSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDecodeCarNeovinVinSpecs = os
  .route({
    method: 'GET',
    path: '/decode/car/neovin/{vin}/specs',
    tags: ['VIN Decoder API'],
    summary: 'NeoVIN Decoder',
    description:
      'Get the basic information on specifications for a car identified by a valid VIN from NeoVIN decoder',
    successDescription: 'Basic sepcifications details about the car',
  })
  .input(
    v.object({
      vin: v.pipe(v.string(), v.minCodePoints(10)),
      api_key: v.optional(v.string()),
      include_generic: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      force_decode: v.optional(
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
  .output(NeoVINSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDecodeCarVinSpecs = os
  .route({
    method: 'GET',
    path: '/decode/car/{vin}/specs',
    tags: ['VIN Decoder API'],
    summary: 'VIN Decoder',
    description: 'Get the basic information on specifications for a car identified by a valid VIN',
    successDescription: 'Basic sepcifications details about the car',
  })
  .input(
    v.object({ vin: v.pipe(v.string(), v.minCodePoints(17)), api_key: v.optional(v.string()) }),
  )
  .output(BuildSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
