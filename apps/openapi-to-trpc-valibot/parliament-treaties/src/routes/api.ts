import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiBusinessItemId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Business item with the ID specified')),
      }),
    )
    .output(BusinessItemResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGovernmentOrganisation: t.procedure
    .output(GovernmentOrganisationResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMembership: t.procedure.output(SeriesMembershipResourceCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTreaty: t.procedure
    .input(
      v.partial(
        v.object({
          SearchText: v.pipe(
            v.nullable(v.string()),
            v.description('Treaties which contains the search text specified'),
          ),
          GovernmentOrganisationId: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
            ),
            v.description('Treaties with the government organisation id specified'),
          ),
          Series: SeriesMembershipTypeSchema,
          ParliamentaryProcess: ParliamentaryProcessSchema,
          DebateScheduled: v.pipe(
            v.nullable(v.boolean()),
            v.description('Treaties which contain a scheduled debate'),
          ),
          MotionToNotRatify: v.pipe(
            v.nullable(v.boolean()),
            v.description('Treaties which contain a motion to not ratify'),
          ),
          RecommendedNotRatify: v.pipe(
            v.nullable(v.boolean()),
            v.description('Treaties which are recommended to not ratify'),
          ),
          House: HouseSchema,
          Skip: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description('The number of records to skip from the first, default is 0'),
          ),
          Take: v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description('The number of records to return, default is 20'),
          ),
        }),
      ),
    )
    .output(TreatyResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyId: t.procedure
    .input(
      v.object({ id: v.pipe(v.nullable(v.string()), v.description('Treaty with ID specified')) }),
    )
    .output(TreatyResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyIdBusinessItems: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('Business items belonging to treaty with the ID specified'),
        ),
      }),
    )
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
