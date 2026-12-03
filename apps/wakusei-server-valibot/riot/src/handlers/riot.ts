import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

export const getRiotAccountV1AccountsByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/riot/account/v1/accounts/by-puuid/{puuid}',
    tags: ['account-v1'],
    summary: 'Get account by puuid',
    description: 'Get account by puuid',
    successDescription: 'Success',
  })
  .input(v.object({ puuid: v.string() }))
  .output(AccountV1AccountDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRiotAccountV1AccountsByRiotIdGameNameTagLine = os
  .route({
    method: 'GET',
    path: '/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}',
    tags: ['account-v1'],
    summary: 'Get account by riot id',
    description: 'Get account by riot id',
    successDescription: 'Success',
  })
  .input(v.object({ tagLine: v.string(), gameName: v.string() }))
  .output(AccountV1AccountDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRiotAccountV1AccountsMe = os
  .route({
    method: 'GET',
    path: '/riot/account/v1/accounts/me',
    tags: ['account-v1'],
    summary: 'Get account by access token',
    description: 'Get account by access token',
    successDescription: 'Success',
  })
  .output(AccountV1AccountDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/riot/account/v1/active-shards/by-game/{game}/by-puuid/{puuid}',
    tags: ['account-v1'],
    summary: 'Get active shard for a player',
    description: 'Get active shard for a player',
    successDescription: 'Success',
  })
  .input(v.object({ game: v.picklist(['val', 'lor', '2xko']), puuid: v.string() }))
  .output(AccountV1ActiveShardDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRiotAccountV1RegionByGameGameByPuuidPuuid = os
  .route({
    method: 'GET',
    path: '/riot/account/v1/region/by-game/{game}/by-puuid/{puuid}',
    tags: ['account-v1'],
    summary: 'Get active region (lol and tft)',
    description: 'Get active region (lol and tft)',
    successDescription: 'Success',
  })
  .input(v.object({ puuid: v.string(), game: v.picklist(['lol', 'tft']) }))
  .output(AccountV1AccountRegionDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
