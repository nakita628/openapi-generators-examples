import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getLorDeckV1DecksMe: t.procedure.output(z.array(LorDeckV1DeckDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLorDeckV1DecksMe: t.procedure
    .input(LorDeckV1NewDeckDtoSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorInventoryV1CardsMe: t.procedure.output(z.array(LorInventoryV1CardDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLorMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(z.object({ puuid: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorMatchV1MatchesMatchId: t.procedure
    .input(z.object({ matchId: z.string() }))
    .output(LorMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLorRankedV1Leaderboards: t.procedure.output(LorRankedV1LeaderboardDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLorStatusV1PlatformData: t.procedure.output(LorStatusV1PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
