import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ValConsoleMatchV1MatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchConsoleV1MatchlistsByPuuidPuuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          puuid: Schema.String,
          platformType: Schema.Literals(['playstation', 'xbox']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValConsoleMatchV1MatchlistDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchConsoleV1RecentMatchesByQueueQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ValConsoleMatchV1RecentMatchesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValConsoleRankedV1LeaderboardsByActActId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actId: Schema.String,
          platformType: Schema.Literals(['playstation', 'xbox']),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValConsoleRankedV1LeaderboardDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValContentV1Contents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ValContentV1ContentDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchV1MatchesMatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ValMatchV1MatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchV1MatchlistsByPuuidPuuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(ValMatchV1MatchlistDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValMatchV1RecentMatchesByQueueQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ValMatchV1RecentMatchesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValRankedV1LeaderboardsByActActId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actId: Schema.String,
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValRankedV1LeaderboardDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValStatusV1PlatformData: t.procedure
    .output(Schema.toStandardSchemaV1(ValStatusV1PlatformDataDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
