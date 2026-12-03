import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TftLeagueV1LeagueEntryDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Challenger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1EntriesTierDivision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tier: Schema.Literals([
            'DIAMOND',
            'EMERALD',
            'PLATINUM',
            'GOLD',
            'SILVER',
            'BRONZE',
            'IRON',
          ]),
          division: Schema.Literals(['I', 'II', 'III', 'IV']),
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TftLeagueV1LeagueEntryDTOSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Grandmaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1Master: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queue: Schema.optionalKey(Schema.Literals(['RANKED_TFT', 'RANKED_TFT_DOUBLE_UP'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TftLeagueV1LeagueListDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftLeagueV1RatedLaddersQueueTop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queue: Schema.Literal('RANKED_TFT_TURBO') })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TftLeagueV1TopRatedLadderEntryDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesByPuuidPuuidIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          puuid: Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          endTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startTime: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftMatchV1MatchesMatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TftMatchV1MatchDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftStatusV1PlatformData: t.procedure
    .output(Schema.toStandardSchemaV1(TftStatusV1PlatformDataDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftSummonerV1SummonersByPuuidEncryptedPUUID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ encryptedPUUID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TftSummonerV1SummonerDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTftSummonerV1SummonersMe: t.procedure
    .output(Schema.toStandardSchemaV1(TftSummonerV1SummonerDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
