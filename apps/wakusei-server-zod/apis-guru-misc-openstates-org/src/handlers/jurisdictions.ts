import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      classification: JurisdictionClassificationSchema.meta({
        description: 'Filter returned jurisdictions by type.',
      }).exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(JurisdictionIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional information to include in response.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(52)
        .exactOptional(),
      apikey: z.string().exactOptional(),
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
    z.object({
      jurisdiction_id: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(JurisdictionIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional includes for the Jurisdiction response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  )
  .output(JurisdictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
