import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'api_key?': type('string'),
    }),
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
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'api_key?': type('string'),
      'include_generic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force_decode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'),
      ),
      'api_key?': type('string'),
    }),
  )
  .output(BuildSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
