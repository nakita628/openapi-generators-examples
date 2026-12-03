import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiBusinessItemId: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'Business item with the ID specified' }),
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
      z.object({
        SearchText: z
          .string()
          .nullable()
          .meta({ description: 'Treaties which contains the search text specified' })
          .exactOptional(),
        GovernmentOrganisationId: z
          .int32()
          .min(1)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Treaties with the government organisation id specified' })
          .exactOptional(),
        Series: SeriesMembershipTypeSchema.exactOptional(),
        ParliamentaryProcess: ParliamentaryProcessSchema.exactOptional(),
        DebateScheduled: z
          .boolean()
          .nullable()
          .meta({ description: 'Treaties which contain a scheduled debate' })
          .exactOptional(),
        MotionToNotRatify: z
          .boolean()
          .nullable()
          .meta({ description: 'Treaties which contain a motion to not ratify' })
          .exactOptional(),
        RecommendedNotRatify: z
          .boolean()
          .nullable()
          .meta({ description: 'Treaties which are recommended to not ratify' })
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        Skip: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ description: 'The number of records to skip from the first, default is 0' })
          .exactOptional(),
        Take: z
          .int32()
          .min(0)
          .max(2147483647)
          .meta({ description: 'The number of records to return, default is 20' })
          .exactOptional(),
      }),
    )
    .output(TreatyResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyId: t.procedure
    .input(
      z.object({ id: z.string().nullable().meta({ description: 'Treaty with ID specified' }) }),
    )
    .output(TreatyResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTreatyIdBusinessItems: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'Business items belonging to treaty with the ID specified' }),
      }),
    )
    .output(BusinessItemResourceCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
