import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

const t = initTRPC.create()

export const riotRouter = t.router({
  getRiotAccountV1AccountsByPuuidPuuid: t.procedure
    .input(z.object({ puuid: z.string() }))
    .output(AccountV1AccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsByRiotIdGameNameTagLine: t.procedure
    .input(z.object({ tagLine: z.string(), gameName: z.string() }))
    .output(AccountV1AccountDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1AccountsMe: t.procedure.output(AccountV1AccountDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid: t.procedure
    .input(z.object({ game: z.enum(['val', 'lor', '2xko']), puuid: z.string() }))
    .output(AccountV1ActiveShardDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRiotAccountV1RegionByGameGameByPuuidPuuid: t.procedure
    .input(z.object({ puuid: z.string(), game: z.enum(['lol', 'tft']) }))
    .output(AccountV1AccountRegionDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
