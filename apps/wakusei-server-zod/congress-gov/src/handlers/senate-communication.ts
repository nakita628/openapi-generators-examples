import { os } from '@orpc/server'
import * as z from 'zod'
import { SenateCommunicationTypeNumberSchema, SenateCommunicationsSchema } from '../components'

export const getSenateCommunication = os
  .route({
    method: 'GET',
    path: '/senate-communication',
    tags: ['senate-communication'],
    summary: 'Returns a list of Senate communications.',
    description: 'Returns a list of Senate communications.',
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
  .output(SenateCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSenateCommunicationCongress = os
  .route({
    method: 'GET',
    path: '/senate-communication/{congress}',
    tags: ['senate-communication'],
    summary: 'Returns a list of Senate communications filtered by the specified congress.',
    description: 'Returns a list of Senate communications filtered by the specified congress.',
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
  .output(SenateCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSenateCommunicationCongressCommunicationType = os
  .route({
    method: 'GET',
    path: '/senate-communication/{congress}/{communicationType}',
    tags: ['senate-communication'],
    summary:
      'Returns a list of Senate communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of Senate communications filtered by the specified congress and communication type.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      communicationType: z.enum(['ec', 'pm', 'pom']),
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
  .output(SenateCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSenateCommunicationCongressCommunicationTypeCommunicationNumber = os
  .route({
    method: 'GET',
    path: '/senate-communication/{congress}/{communicationType}/{communicationNumber}',
    tags: ['senate-communication'],
    summary:
      'Returns a list of Senate communications filtered by the specified congress and communication type..',
    description:
      'Returns a list of Senate communications filtered by the specified congress and communication type.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      communicationType: z.enum(['ec', 'pm', 'pom']),
      communicationNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(SenateCommunicationTypeNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
