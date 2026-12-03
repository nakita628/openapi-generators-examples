import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ValConsoleMatchV1MatchDtoSchema,
  ValConsoleMatchV1MatchlistDtoSchema,
  ValConsoleMatchV1RecentMatchesDtoSchema,
  ValConsoleRankedV1LeaderboardDtoSchema,
  ValContentV1ContentDtoSchema,
  ValMatchV1MatchDtoSchema,
  ValMatchV1MatchlistDtoSchema,
  ValMatchV1RecentMatchesDtoSchema,
  ValRankedV1LeaderboardDtoSchema,
  ValStatusV1PlatformDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const valRouter = t.router({
  getValMatchConsoleV1MatchesMatchId: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(ValConsoleMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchConsoleV1MatchlistsByPuuidPuuid: t.procedure
    .input(v.object({ puuid: v.string(), platformType: v.picklist(['playstation', 'xbox']) }))
    .output(ValConsoleMatchV1MatchlistDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchConsoleV1RecentMatchesByQueueQueue: t.procedure
    .input(
      v.object({
        queue: v.picklist([
          'console_unrated',
          'console_swiftplay',
          'console_hurm',
          'console_deathmatch',
          'console_competitive',
          'console_skirmish2v2',
          'console_skirmishascension1v1',
          'console_skirmishascension2v2',
          'console_abilitydraftarena',
        ]),
      }),
    )
    .output(ValConsoleMatchV1RecentMatchesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValConsoleRankedV1LeaderboardsByActActId: t.procedure
    .input(
      v.object({
        actId: v.string(),
        platformType: v.picklist(['playstation', 'xbox']),
        startIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ValConsoleRankedV1LeaderboardDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValContentV1Contents: t.procedure
    .input(v.partial(v.object({ locale: v.string() })))
    .output(ValContentV1ContentDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchV1MatchesMatchId: t.procedure
    .input(v.object({ matchId: v.string() }))
    .output(ValMatchV1MatchDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchV1MatchlistsByPuuidPuuid: t.procedure
    .input(v.object({ puuid: v.string() }))
    .output(ValMatchV1MatchlistDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchV1RecentMatchesByQueueQueue: t.procedure
    .input(
      v.object({
        queue: v.picklist([
          'competitive',
          'unrated',
          'spikerush',
          'tournamentmode',
          'deathmatch',
          'onefa',
          'ggteam',
          'hurm',
          'swiftplay',
          'skirmish2v2',
          'skirmishascension1v1',
          'skirmishascension2v2',
          'test',
          'abilitydraftarena',
        ]),
      }),
    )
    .output(ValMatchV1RecentMatchesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValRankedV1LeaderboardsByActActId: t.procedure
    .input(
      v.object({
        actId: v.string(),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        startIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ValRankedV1LeaderboardDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValStatusV1PlatformData: t.procedure.output(ValStatusV1PlatformDataDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
