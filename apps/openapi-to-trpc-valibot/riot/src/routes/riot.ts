import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

const t = initTRPC.create()

export const riotRouter = t.router({
  getRiotAccountV1AccountsByPuuidPuuid: t.procedure
    .input(v.object({ puuid: v.string() }))
    .output(AccountV1AccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsByRiotIdGameNameTagLine: t.procedure
    .input(v.object({ tagLine: v.string(), gameName: v.string() }))
    .output(AccountV1AccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsMe: t.procedure.output(AccountV1AccountDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid: t.procedure
    .input(v.object({ game: v.picklist(['val', 'lor', '2xko']), puuid: v.string() }))
    .output(AccountV1ActiveShardDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1RegionByGameGameByPuuidPuuid: t.procedure
    .input(v.object({ puuid: v.string(), game: v.picklist(['lol', 'tft']) }))
    .output(AccountV1AccountRegionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
