import { os } from '@orpc/server'
import * as v from 'valibot'
import { ServiceCredentialTypeSchema, ServiceCredentialTypesCollectionSchema } from '../components'

export const getServiceCredentialTypes = os
  .route({
    method: 'GET',
    path: '/service_credential_types',
    tags: ['ServiceCredentialType'],
    summary: 'List ServiceCredentialTypes',
    description: 'Returns an array of ServiceCredentialType objects',
    successDescription: 'ServiceCredentialTypes collection',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'object' }),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'object' }),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
    }),
  )
  .output(ServiceCredentialTypesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceCredentialTypesId = os
  .route({
    method: 'GET',
    path: '/service_credential_types/{id}',
    tags: ['ServiceCredentialType'],
    summary: 'Show an existing ServiceCredentialType',
    description: 'Returns a ServiceCredentialType object',
    successDescription: 'ServiceCredentialType info',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
  .output(ServiceCredentialTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
