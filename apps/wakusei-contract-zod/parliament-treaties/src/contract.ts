import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getApiBusinessItemId: oc
    .route({
      method: 'GET',
      path: '/api/BusinessItem/{id}',
      tags: ['BusinessItem'],
      summary: 'Returns business item by ID.',
      successDescription: 'The requested business item',
    })
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Business item with the ID specified' }),
      }),
    )
    .output(BusinessItemResourceSchema),
  getApiGovernmentOrganisation: oc
    .route({
      method: 'GET',
      path: '/api/GovernmentOrganisation',
      tags: ['GovernmentOrganisation'],
      summary: 'Returns all government organisations.',
      successDescription: 'Success',
    })
    .output(GovernmentOrganisationResourceCollectionSchema),
  getApiSeriesMembership: oc
    .route({
      method: 'GET',
      path: '/api/SeriesMembership',
      tags: ['SeriesMembership'],
      summary: 'Returns all series memberships.',
      successDescription: 'Success',
    })
    .output(SeriesMembershipResourceCollectionSchema),
  getApiTreaty: oc
    .route({
      method: 'GET',
      path: '/api/Treaty',
      tags: ['Treaty'],
      summary: 'Returns a list of treaties.',
      successDescription: 'A list of treaties',
    })
    .input(
      z.object({
        SearchText: z
          .string()
          .nullable()
          .meta({ description: 'Treaties which contains the search text specified' })
          .exactOptional(),
        GovernmentOrganisationId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Treaties with the government organisation id specified' }),
          )
          .exactOptional(),
        Series: SeriesMembershipTypeSchema.exactOptional(),
        ParliamentaryProcess: ParliamentaryProcessSchema.exactOptional(),
        DebateScheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which contain a scheduled debate' }),
          )
          .exactOptional(),
        MotionToNotRatify: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which contain a motion to not ratify' }),
          )
          .exactOptional(),
        RecommendedNotRatify: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which are recommended to not ratify' }),
          )
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({ description: 'The number of records to skip from the first, default is 0' })
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({ description: 'The number of records to return, default is 20' })
          .exactOptional(),
      }),
    )
    .output(TreatyResourceCollectionSchema),
  getApiTreatyId: oc
    .route({
      method: 'GET',
      path: '/api/Treaty/{id}',
      tags: ['Treaty'],
      summary: 'Returns a treaty by ID.',
      successDescription: 'Details of the requested treaty',
    })
    .input(
      z.object({ id: z.string().nullable().meta({ description: 'Treaty with ID specified' }) }),
    )
    .output(TreatyResourceSchema),
  getApiTreatyIdBusinessItems: oc
    .route({
      method: 'GET',
      path: '/api/Treaty/{id}/BusinessItems',
      tags: ['Treaty'],
      summary: 'Returns business items belonging to the treaty with ID.',
      successDescription: 'The business items for the requested treaty',
    })
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'Business items belonging to treaty with the ID specified' }),
      }),
    )
    .output(BusinessItemResourceCollectionSchema),
}
