import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      communicationType: v.picklist(['ec', 'ml', 'pm', 'pt']),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      communicationType: v.picklist(['ec', 'ml', 'pm', 'pt']),
      communicationNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
    }),
  )
  .output(HouseCommunicationTypeNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
