import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TftLeagueV1LeagueEntryDTOSchema,
  TftLeagueV1LeagueListDTOSchema,
  TftLeagueV1TopRatedLadderEntryDtoSchema,
  TftMatchV1MatchDtoSchema,
  TftStatusV1PlatformDataDtoSchema,
  TftSummonerV1SummonerDTOSchema,
} from '../components'

const t = initTRPC.create()

export const tftRouter = t.router({
  getTftLeagueV1ByPuuidPuuid: t.procedure
    .input(z.object({ puuid: z.string() }))
    .output(z.array(TftLeagueV1LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Challenger: t.procedure
    .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1EntriesTierDivision: t.procedure
    .input(
      z.object({
        tier: z.enum(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        division: z.enum(['I', 'II', 'III', 'IV']),
        queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional(),
        page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(TftLeagueV1LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Grandmaster: t.procedure
    .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Master: t.procedure
    .input(z.object({ queue: z.enum(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']).exactOptional() }))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1RatedLaddersQueueTop: t.procedure
    .input(z.object({ queue: z.literal('RANKED_TFT_TURBO') }))
    .output(z.array(TftLeagueV1TopRatedLadderEntryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(
      z.object({
        puuid: z.string(),
        start: z.int32().exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        count: z.int32().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesMatchId: t.procedure
    .input(z.object({ matchId: z.string() }))
    .output(TftMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftStatusV1PlatformData: t.procedure.output(TftStatusV1PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTftSummonerV1SummonersByPuuidEncryptedPUUID: t.procedure
    .input(z.object({ encryptedPUUID: z.string() }))
    .output(TftSummonerV1SummonerDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftSummonerV1SummonersMe: t.procedure.output(TftSummonerV1SummonerDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
