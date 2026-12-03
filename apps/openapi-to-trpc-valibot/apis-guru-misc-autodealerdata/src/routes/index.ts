import { initTRPC } from '@trpc/server'
import { daysSupplyRouter } from './days-supply'
import { daysToSellRouter } from './days-to-sell'
import { getBrandsRouter } from './get-brands'
import { getDealersRouter } from './get-dealers'
import { getDealersByIDRouter } from './get-dealers-by-id'
import { getDealersByRegionRouter } from './get-dealers-by-region'
import { getInactiveModelsRouter } from './get-inactive-models'
import { getModelsRouter } from './get-models'
import { getRegionBrandMarketShareRouter } from './get-region-brand-market-share'
import { getRegionMarketShareRouter } from './get-region-market-share'
import { getRegionsRouter } from './get-regions'
import { getSubUserKeysRouter } from './get-sub-user-keys'
import { getTokenRouter } from './get-token'
import { listPriceRouter } from './list-price'
import { listingsRouter } from './listings'
import { listings2Router } from './listings2'
import { listingsByDateRouter } from './listings-by-date'
import { listingsByRegionRouter } from './listings-by-region'
import { listingsByRegionAndDateRouter } from './listings-by-region-and-date'
import { listingsByZipCodeRouter } from './listings-by-zip-code'
import { listingsByZipCodeAndDateRouter } from './listings-by-zip-code-and-date'
import { makeSubUserKeyRouter } from './make-sub-user-key'
import { modelYearDistRouter } from './model-year-dist'
import { regionDailySalesRouter } from './region-daily-sales'
import { regionSalesRouter } from './region-sales'
import { revokeSubUserKeyRouter } from './revoke-sub-user-key'
import { salePriceRouter } from './sale-price'
import { salePriceHistogramRouter } from './sale-price-histogram'
import { similarSalePriceRouter } from './similar-sale-price'
import { topModelsRouter } from './top-models'
import { valuationRouter } from './valuation'
import { vehicleHistoryRouter } from './vehicle-history'
import { vehicleSeenRouter } from './vehicle-seen'
import { vinDecodeRouter } from './vin-decode'

const t = initTRPC.create()

export const appRouter = t.router({
  daysSupply: daysSupplyRouter,
  daysToSell: daysToSellRouter,
  getBrands: getBrandsRouter,
  getDealers: getDealersRouter,
  getDealersByID: getDealersByIDRouter,
  getDealersByRegion: getDealersByRegionRouter,
  getInactiveModels: getInactiveModelsRouter,
  getModels: getModelsRouter,
  getRegionBrandMarketShare: getRegionBrandMarketShareRouter,
  getRegionMarketShare: getRegionMarketShareRouter,
  getRegions: getRegionsRouter,
  getSubUserKeys: getSubUserKeysRouter,
  getToken: getTokenRouter,
  listPrice: listPriceRouter,
  listings: listingsRouter,
  listings2: listings2Router,
  listingsByDate: listingsByDateRouter,
  listingsByRegion: listingsByRegionRouter,
  listingsByRegionAndDate: listingsByRegionAndDateRouter,
  listingsByZipCode: listingsByZipCodeRouter,
  listingsByZipCodeAndDate: listingsByZipCodeAndDateRouter,
  makeSubUserKey: makeSubUserKeyRouter,
  modelYearDist: modelYearDistRouter,
  regionDailySales: regionDailySalesRouter,
  regionSales: regionSalesRouter,
  revokeSubUserKey: revokeSubUserKeyRouter,
  salePrice: salePriceRouter,
  salePriceHistogram: salePriceHistogramRouter,
  similarSalePrice: similarSalePriceRouter,
  topModels: topModelsRouter,
  valuation: valuationRouter,
  vehicleHistory: vehicleHistoryRouter,
  vehicleSeen: vehicleSeenRouter,
  vinDecode: vinDecodeRouter,
})
