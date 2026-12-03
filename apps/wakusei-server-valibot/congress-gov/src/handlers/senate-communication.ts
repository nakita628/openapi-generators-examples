import { os } from '@orpc/server'
import * as v from 'valibot'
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
      communicationType: v.picklist(['ec', 'pm', 'pom']),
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
      communicationType: v.picklist(['ec', 'pm', 'pom']),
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
  .output(SenateCommunicationTypeNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
