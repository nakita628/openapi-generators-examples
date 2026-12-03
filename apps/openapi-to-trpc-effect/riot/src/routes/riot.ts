import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

const t = initTRPC.create()

export const riotRouter = t.router({
  getRiotAccountV1AccountsByPuuidPuuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccountV1AccountDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsByRiotIdGameNameTagLine: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tagLine: Schema.String, gameName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AccountV1AccountDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsMe: t.procedure
    .output(Schema.toStandardSchemaV1(AccountV1AccountDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ game: Schema.Literals(['val', 'lor', '2xko']), puuid: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountV1ActiveShardDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1RegionByGameGameByPuuidPuuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ puuid: Schema.String, game: Schema.Literals(['lol', 'tft']) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountV1AccountRegionDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
