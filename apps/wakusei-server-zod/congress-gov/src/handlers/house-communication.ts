import { os } from '@orpc/server'
import * as z from 'zod'
import { HouseCommunicationTypeNumberSchema, HouseCommunicationsSchema } from '../components'

export const getHouseCommunication = os
  .route({
    method: 'GET',
    path: '/house-communication',
    tags: ['house-communication'],
    summary: 'Returns a list of House communications.',
    description: 'Returns a list of House communications.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(HouseCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseCommunicationCongress = os
  .route({
    method: 'GET',
    path: '/house-communication/{congress}',
    tags: ['house-communication'],
    summary: 'Returns a list of House communications filtered by the specified congress.',
    description: 'Returns a list of House communications filtered by the specified congress.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(HouseCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseCommunicationCongressCommunicationType = os
  .route({
    method: 'GET',
    path: '/house-communication/{congress}/{communicationType}',
    tags: ['house-communication'],
    summary:
      'Returns a list of House communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of House communications filtered by the specified congress and communication type.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      communicationType: z.enum(['ec', 'ml', 'pm', 'pt']),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(HouseCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHouseCommunicationCongressCommunicationTypeCommunicationNumber = os
  .route({
    method: 'GET',
    path: '/house-communication/{congress}/{communicationType}/{communicationNumber}',
    tags: ['house-communication'],
    summary:
      'Returns a list of House communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of House communications filtered by the specified congress and communication type.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      communicationType: z.enum(['ec', 'ml', 'pm', 'pt']),
      communicationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(HouseCommunicationTypeNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
