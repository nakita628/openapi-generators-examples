import { os } from '@orpc/server'
import * as z from 'zod'
import { OrgClassificationSchema, PersonIncludeSchema, PersonListSchema } from '../components'

export const getPeople = os
  .route({
    method: 'GET',
    path: '/people',
    tags: ['people'],
    summary: 'People Search',
    description:
      'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jurisdiction: z
        .string()
        .meta({ description: 'Filter by jurisdiction name or id.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Filter by name, case-insensitive match.' })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .meta({ description: 'Filter by id, can be specified multiple times for multiple people.' })
        .exactOptional(),
      org_classification: OrgClassificationSchema.meta({
        description: 'Filter by current role.',
      }).exactOptional(),
      district: z.string().meta({ description: 'Filter by district name.' }).exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PersonIncludeSchema),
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
        .default(10)
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  )
  .output(PersonListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
