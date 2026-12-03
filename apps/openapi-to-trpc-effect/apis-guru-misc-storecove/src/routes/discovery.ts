import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
} from '../components'

const t = initTRPC.create()

export const discoveryRouter = t.router({
  postDiscoveryExists: t.procedure
    .input(Schema.toStandardSchemaV1(DiscoverableParticipantSchema))
    .output(Schema.toStandardSchemaV1(DiscoveredParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryIdentifiers: t.procedure
    .output(Schema.toStandardSchemaV1(CountrySpecificationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscoveryReceives: t.procedure
    .input(Schema.toStandardSchemaV1(DiscoverableParticipantSchema))
    .output(Schema.toStandardSchemaV1(DiscoveredParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
