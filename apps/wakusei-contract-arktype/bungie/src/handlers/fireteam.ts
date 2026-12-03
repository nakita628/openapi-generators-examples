import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFireteamClanGroupIdActiveCount = os.getFireteamClanGroupIdActiveCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage =
  os.getFireteamClanGroupIdAvailablePlatformActivityTypeDateRangeSlotFilterPublicOnlyPage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage =
  os.getFireteamSearchAvailablePlatformActivityTypeDateRangeSlotFilterPage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getFireteamClanGroupIdMyPlatformIncludeClosedPage =
  os.getFireteamClanGroupIdMyPlatformIncludeClosedPage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFireteamClanGroupIdSummaryFireteamId =
  os.getFireteamClanGroupIdSummaryFireteamId.handler(async ({ input }) => { throw new Error('Not implemented') })
