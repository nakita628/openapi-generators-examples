import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BusinessItemResourceCollectionSchema,
  BusinessItemResourceSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  ParliamentaryProcessSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatyResourceCollectionSchema,
  TreatyResourceSchema,
} from '../components'

export const getApiBusinessItemId = os
  .route({
    method: 'GET',
    path: '/api/BusinessItem/{id}',
    tags: ['BusinessItem'],
    summary: 'Returns business item by ID.',
    successDescription: 'The requested business item',
  })
  .input(
    v.object({
      id: v.pipe(v.nullable(v.string()), v.description('Business item with the ID specified')),
    }),
  )
  .output(BusinessItemResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGovernmentOrganisation = os
  .route({
    method: 'GET',
    path: '/api/GovernmentOrganisation',
    tags: ['GovernmentOrganisation'],
    summary: 'Returns all government organisations.',
    successDescription: 'Success',
  })
  .output(GovernmentOrganisationResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSeriesMembership = os
  .route({
    method: 'GET',
    path: '/api/SeriesMembership',
    tags: ['SeriesMembership'],
    summary: 'Returns all series memberships.',
    successDescription: 'Success',
  })
  .output(SeriesMembershipResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTreaty = os
  .route({
    method: 'GET',
    path: '/api/Treaty',
    tags: ['Treaty'],
    summary: 'Returns a list of treaties.',
    successDescription: 'A list of treaties',
  })
  .input(
    v.object({
      SearchText: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Treaties which contains the search text specified'),
        ),
      ),
      GovernmentOrganisationId: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
          ),
          v.description('Treaties with the government organisation id specified'),
        ),
      ),
      Series: v.optional(SeriesMembershipTypeSchema),
      ParliamentaryProcess: v.optional(ParliamentaryProcessSchema),
      DebateScheduled: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Treaties which contain a scheduled debate'),
        ),
      ),
      MotionToNotRatify: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Treaties which contain a motion to not ratify'),
        ),
      ),
      RecommendedNotRatify: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Treaties which are recommended to not ratify'),
        ),
      ),
      House: v.optional(HouseSchema),
      Skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description('The number of records to skip from the first, default is 0'),
        ),
      ),
      Take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description('The number of records to return, default is 20'),
        ),
      ),
    }),
  )
  .output(TreatyResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTreatyId = os
  .route({
    method: 'GET',
    path: '/api/Treaty/{id}',
    tags: ['Treaty'],
    summary: 'Returns a treaty by ID.',
    successDescription: 'Details of the requested treaty',
  })
  .input(
    v.object({ id: v.pipe(v.nullable(v.string()), v.description('Treaty with ID specified')) }),
  )
  .output(TreatyResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTreatyIdBusinessItems = os
  .route({
    method: 'GET',
    path: '/api/Treaty/{id}/BusinessItems',
    tags: ['Treaty'],
    summary: 'Returns business items belonging to the treaty with ID.',
    successDescription: 'The business items for the requested treaty',
  })
  .input(
    v.object({
      id: v.pipe(
        v.nullable(v.string()),
        v.description('Business items belonging to treaty with the ID specified'),
      ),
    }),
  )
  .output(BusinessItemResourceCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
