import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Account = os.getV2Account.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AccountActivities = os.getV2AccountActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AccountActivitiesActivityType = os.getV2AccountActivitiesActivityType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2AccountConfigurations = os.getV2AccountConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2AccountConfigurations = os.patchV2AccountConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2AccountPortfolioHistory = os.getV2AccountPortfolioHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Assets = os.getV2Assets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2AssetsSymbolOrAssetId = os.getV2AssetsSymbolOrAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Calendar = os.getV2Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Clock = os.getV2Clock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CorporateActionsAnnouncements = os.getV2CorporateActionsAnnouncements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CorporateActionsAnnouncementsId = os.getV2CorporateActionsAnnouncementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OptionsContracts = os.getV2OptionsContracts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OptionsContractsSymbolOrId = os.getV2OptionsContractsSymbolOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Orders = os.getV2Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Orders = os.postV2Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Orders = os.deleteV2Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OrdersOrderId = os.getV2OrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2OrdersOrderId = os.deleteV2OrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2OrdersOrderId = os.patchV2OrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OrdersByClientOrderId = os.getV2OrdersByClientOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Positions = os.getV2Positions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Positions = os.deleteV2Positions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PositionsSymbolOrAssetId = os.getV2PositionsSymbolOrAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2PositionsSymbolOrAssetId = os.deleteV2PositionsSymbolOrAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PositionsSymbolOrContractIdDoNotExercise =
  os.postV2PositionsSymbolOrContractIdDoNotExercise.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PositionsSymbolOrContractIdExercise =
  os.postV2PositionsSymbolOrContractIdExercise.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TokenizationMint = os.postV2TokenizationMint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TokenizationRequests = os.getV2TokenizationRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TokenizationRequestsTokenizationRequestId =
  os.getV2TokenizationRequestsTokenizationRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TokenizationRequestsByClientRequestId =
  os.getV2TokenizationRequestsByClientRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Wallets = os.getV2Wallets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WalletsFeesEstimate = os.getV2WalletsFeesEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WalletsTransfers = os.getV2WalletsTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WalletsTransfersTransferId = os.getV2WalletsTransfersTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WalletsTravelRuleVasps = os.getV2WalletsTravelRuleVasps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WalletsWhitelists = os.getV2WalletsWhitelists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WalletsWhitelists = os.postV2WalletsWhitelists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WalletsWhitelistsWhitelistedAddressId =
  os.deleteV2WalletsWhitelistsWhitelistedAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo =
  os.patchV2WalletsWhitelistsWhitelistedAddressIdTravelRuleInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Watchlists = os.getV2Watchlists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Watchlists = os.postV2Watchlists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WatchlistsWatchlistId = os.getV2WatchlistsWatchlistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WatchlistsWatchlistId = os.postV2WatchlistsWatchlistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2WatchlistsWatchlistId = os.putV2WatchlistsWatchlistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2WatchlistsWatchlistId = os.deleteV2WatchlistsWatchlistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2WatchlistsWatchlistIdSymbol = os.deleteV2WatchlistsWatchlistIdSymbol.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WatchlistsByName = os.getV2WatchlistsByName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WatchlistsByName = os.postV2WatchlistsByName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2WatchlistsByName = os.putV2WatchlistsByName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WatchlistsByName = os.deleteV2WatchlistsByName.handler(async ({ input }) => { throw new Error('Not implemented') })
