import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
  JurisdictionSchema,
} from '../components'

export const getJurisdictions = os
  .route({
    method: 'GET',
    path: '/jurisdictions',
    tags: ['jurisdictions'],
    summary: 'Jurisdiction List',
    description: 'Get list of supported Jurisdictions, a Jurisdiction is a state or municipality.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      classification: v.optional(
        v.pipe(
          JurisdictionClassificationSchema,
          v.description('Filter returned jurisdictions by type.'),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(JurisdictionIncludeSchema),
            ),
            [],
          ),
          v.description('Additional information to include in response.'),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '52',
          ),
          v.metadata({ default: 52 }),
        ),
      ),
      apikey: v.optional(v.string()),
    }),
  )
  .output(JurisdictionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJurisdictionsJurisdictionId = os
  .route({
    method: 'GET',
    path: '/jurisdictions/{jurisdiction_id}',
    tags: ['jurisdictions'],
    summary: 'Jurisdiction Detail',
    description: 'Get details on a single Jurisdiction (e.g. state or municipality).',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jurisdiction_id: v.string(),
      include: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(JurisdictionIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Jurisdiction response.'),
        ),
      ),
      apikey: v.optional(v.string()),
    }),
  )
  .output(JurisdictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
