import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ vin: z.string().min(10), api_key: z.string().exactOptional() }))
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
    z.object({
      vin: z.string().min(10),
      api_key: z.string().exactOptional(),
      include_generic: z.stringbool().default(false).exactOptional(),
      force_decode: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ vin: z.string().min(17), api_key: z.string().exactOptional() }))
  .output(BuildSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
