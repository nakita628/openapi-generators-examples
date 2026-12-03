import { os } from '@orpc/server'
import * as z from 'zod'

export const getHoldings = os
  .route({
    method: 'GET',
    path: '/holdings',
    tags: ['Holdings'],
    summary: 'Get Holdings',
    description:
      'The get holdings service is used to get the list of holdings of a user.<br>Supported holding types can be employeeStockOption, moneyMarketFund, bond, etc. and is obtained using get holding type list service. <br>Asset classifications for the holdings need to be requested through the "include" parameter.<br>Asset classification information for holdings are not available by default, as it is a premium feature.<br>',
  })
  .input(
    z.object({
      accountId: z.string().exactOptional(),
      'assetClassification.classificationType': z.string().exactOptional(),
      classificationValue: z.string().exactOptional(),
      include: z.string().exactOptional(),
      providerAccountId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHoldingsAssetClassificationList = os
  .route({
    method: 'GET',
    path: '/holdings/assetClassificationList',
    tags: ['Holdings'],
    summary: 'Get Asset Classification List',
    description:
      'The get asset classifications list service is used to get the supported asset classifications. <br>The response includes different classification types like assetClass, country, sector, style, etc. and the values corresponding to each type.<br>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHoldingsHoldingTypeList = os
  .route({
    method: 'GET',
    path: '/holdings/holdingTypeList',
    tags: ['Holdings'],
    summary: 'Get Holding Type List',
    description:
      'The get holding types list service is used to get the supported holding types.<br>The response includes different holding types such as future, moneyMarketFund, stock, etc. and it returns the supported holding types <br>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHoldingsSecurities = os
  .route({
    method: 'GET',
    path: '/holdings/securities',
    tags: ['Holdings'],
    summary: 'Get Security Details',
    description:
      'The get security details service is used to get all the security information for the holdings<br>',
  })
  .input(z.object({ holdingId: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
