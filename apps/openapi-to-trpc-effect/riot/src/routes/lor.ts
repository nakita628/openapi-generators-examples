import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LorDeckV1DeckDtoSchema,
  LorDeckV1NewDeckDtoSchema,
  LorInventoryV1CardDtoSchema,
  LorMatchV1MatchDtoSchema,
  LorRankedV1LeaderboardDtoSchema,
  LorStatusV1PlatformDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const lorRouter = t.router({
  getLorDeckV1DecksMe: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LorDeckV1DeckDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLorDeckV1DecksMe: t.procedure
    .input(Schema.toStandardSchemaV1(LorDeckV1NewDeckDtoSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorInventoryV1CardsMe: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LorInventoryV1CardDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorMatchV1MatchesMatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LorMatchV1MatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorRankedV1Leaderboards: t.procedure
    .output(Schema.toStandardSchemaV1(LorRankedV1LeaderboardDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorStatusV1PlatformData: t.procedure
    .output(Schema.toStandardSchemaV1(LorStatusV1PlatformDataDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
