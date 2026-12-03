import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Business item with the ID specified',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessItemResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGovernmentOrganisation: t.procedure
    .output(Schema.toStandardSchemaV1(GovernmentOrganisationResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSeriesMembership: t.procedure
    .output(Schema.toStandardSchemaV1(SeriesMembershipResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreaty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SearchText: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Treaties which contains the search text specified',
            }),
          ),
          GovernmentOrganisationId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Treaties with the government organisation id specified' }),
          ),
          Series: Schema.optionalKey(SeriesMembershipTypeSchema),
          ParliamentaryProcess: Schema.optionalKey(ParliamentaryProcessSchema),
          DebateScheduled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Treaties which contain a scheduled debate',
            }),
          ),
          MotionToNotRatify: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Treaties which contain a motion to not ratify',
            }),
          ),
          RecommendedNotRatify: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Treaties which are recommended to not ratify',
            }),
          ),
          House: Schema.optionalKey(HouseSchema),
          Skip: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description: 'The number of records to skip from the first, default is 0',
            }),
          ),
          Take: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'The number of records to return, default is 20' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TreatyResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({ description: 'Treaty with ID specified' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TreatyResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyIdBusinessItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String).annotate({
            description: 'Business items belonging to treaty with the ID specified',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessItemResourceCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
