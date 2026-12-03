import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ puuid: v.string() }))
    .output(v.array(TftLeagueV1LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Challenger: t.procedure
    .input(v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1EntriesTierDivision: t.procedure
    .input(
      v.object({
        tier: v.picklist(['DIAMOND', 'EMERALD', 'PLATINUM', 'GOLD', 'SILVER', 'BRONZE', 'IRON']),
        division: v.picklist(['I', 'II', 'III', 'IV']),
        queue: v.optional(v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(TftLeagueV1LeagueEntryDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Grandmaster: t.procedure
    .input(v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Master: t.procedure
    .input(v.partial(v.object({ queue: v.picklist(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP']) })))
    .output(TftLeagueV1LeagueListDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1RatedLaddersQueueTop: t.procedure
    .input(v.object({ queue: v.literal('RANKED_TFT_TURBO') }))
    .output(v.array(TftLeagueV1TopRatedLadderEntryDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(
      v.object({
        puuid: v.string(),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        endTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesMatchId: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(TftMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftStatusV1PlatformData: t.procedure.output(TftStatusV1PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTftSummonerV1SummonersByPuuidEncryptedPUUID: t.procedure
    .input(v.object({ encryptedPUUID: v.string() }))
    .output(TftSummonerV1SummonerDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftSummonerV1SummonersMe: t.procedure.output(TftSummonerV1SummonerDTOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
