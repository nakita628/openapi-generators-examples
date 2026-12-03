import { oc } from '@orpc/contract'
import * as z from 'zod'
import { CreatePaymentRequestSchema } from './components'

export const contract = {
  getAgeusdInfo: oc.route({
    method: 'GET',
    path: '/ageusd/info',
    tags: ['ageUsd'],
    summary: 'Returns state of AgeUSD at this moment',
  }),
  getCancelbabelBoxId: oc
    .route({ method: 'GET', path: '/cancelbabel/{boxId}', tags: ['babel-fee-controller'] })
    .input(z.object({ boxId: z.string() })),
  getCreatebabelAddress: oc
    .route({
      method: 'GET',
      path: '/createbabel/{address}',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(
      z.object({
        address: z.string(),
        tokenId: z.string(),
        ergAmount: z.coerce.bigint().pipe(z.int64()),
        tokenAmount: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
  getMosaikBabelfee: oc.route({
    method: 'GET',
    path: '/mosaik/babelfee/',
    tags: ['babel-fee-controller'],
  }),
  getMosaikBabelfeeNewoffer: oc.route({
    method: 'GET',
    path: '/mosaik/babelfee/newoffer',
    tags: ['babel-fee-new-offer-controller'],
  }),
  postMosaikBabelfeeNewofferDoit: oc
    .route({
      method: 'POST',
      path: '/mosaik/babelfee/newoffer/doit',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(z.record(z.string(), z.object({}))),
  postMosaikBabelfeeNewofferNewInput: oc
    .route({
      method: 'POST',
      path: '/mosaik/babelfee/newoffer/new-input',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(z.record(z.string(), z.object({}))),
  getMosaikBabelfeeNotificationcheck: oc.route({
    method: 'GET',
    path: '/mosaik/babelfee/notificationcheck',
    tags: ['babel-fee-controller'],
  }),
  getMosaikBoxconsolidation: oc.route({
    method: 'GET',
    path: '/mosaik/boxconsolidation/',
    tags: ['box-consolidation-controller'],
  }),
  getMosaikBoxconsolidationConsolidateP2pkaddress: oc
    .route({
      method: 'GET',
      path: '/mosaik/boxconsolidation/consolidate/{p2pkaddress}',
      tags: ['box-consolidation-controller'],
    })
    .input(z.object({ p2pkaddress: z.string() })),
  getMosaikTokenburn: oc.route({
    method: 'GET',
    path: '/mosaik/tokenburn',
    tags: ['token-burn-controller'],
  }),
  getMosaikTokenburnGetUuid: oc
    .route({ method: 'GET', path: '/mosaik/tokenburn/get/{uuid}', tags: ['token-burn-controller'] })
    .input(z.object({ uuid: z.string() })),
  postMosaikTokenburnPrepare: oc
    .route({ method: 'POST', path: '/mosaik/tokenburn/prepare', tags: ['token-burn-controller'] })
    .input(z.record(z.string(), z.object({}))),
  postPaymentAddrequest: oc
    .route({
      method: 'POST',
      path: '/payment/addrequest',
      tags: ['paymentPortal'],
      summary:
        'Creates a new payment request. Will return request id to check for transaction state and ergopay url to show the user as QR code',
    })
    .input(CreatePaymentRequestSchema),
  getPaymentStateRequestId: oc
    .route({
      method: 'GET',
      path: '/payment/state/{requestId}',
      tags: ['paymentPortal'],
      summary:
        'Returns the state of a payment request. Please note that payment requests are purged after some time, so persist the state at your side when needed',
    })
    .input(z.object({ requestId: z.string() })),
  getPeersList: oc
    .route({
      method: 'GET',
      path: '/peers/list',
      tags: ['peerDetection'],
      summary: 'Lists known peers sorted by block height',
    })
    .input(
      z.object({
        unreachable: z.stringbool().default(false).exactOptional(),
        closedApi: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
  getSigrsvExchange: oc
    .route({
      method: 'GET',
      path: '/sigrsv/exchange/',
      tags: ['ageUsd'],
      summary: 'Builds ErgoPayRequest for SigRSV exchange',
    })
    .input(
      z.object({
        amount: z.coerce.bigint().pipe(z.int64()),
        address: z.string(),
        checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
  getSigrsvExchangeAmountInfo: oc
    .route({
      method: 'GET',
      path: '/sigrsv/exchange/{amount}/info',
      tags: ['ageUsd'],
      summary: 'Calculates SigRSV exchange',
    })
    .input(z.object({ amount: z.coerce.bigint().pipe(z.int64()) })),
  getSigrsvPrice: oc.route({
    method: 'GET',
    path: '/sigrsv/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaRSV',
  }),
  getSigusdExchange: oc
    .route({
      method: 'GET',
      path: '/sigusd/exchange/',
      tags: ['ageUsd'],
      summary: 'Builds ErgoPayRequest for SigUSD exchange',
    })
    .input(
      z.object({
        amount: z.coerce.bigint().pipe(z.int64()),
        address: z.string(),
        checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
  getSigusdExchangeAmountInfo: oc
    .route({
      method: 'GET',
      path: '/sigusd/exchange/{amount}/info',
      tags: ['ageUsd'],
      summary: 'Calculates SigUSD exchange',
    })
    .input(z.object({ amount: z.coerce.bigint().pipe(z.int64()) })),
  getSigusdPrice: oc.route({
    method: 'GET',
    path: '/sigusd/price',
    tags: ['ageUsd'],
    summary: 'Lists price and available volume for SigmaUSD',
  }),
  getTokensCheckTokenIdTokenName: oc
    .route({
      method: 'GET',
      path: '/tokens/check/{tokenId}/{tokenName}',
      tags: ['tokenVerification'],
      summary: 'Check a token verification',
    })
    .input(z.object({ tokenId: z.string(), tokenName: z.string() })),
  getTokensListBlocked: oc.route({
    method: 'GET',
    path: '/tokens/listBlocked',
    tags: ['tokenVerification'],
    summary: 'Lists all blocked tokens',
  }),
  getTokensListGenuine: oc.route({
    method: 'GET',
    path: '/tokens/listGenuine',
    tags: ['tokenVerification'],
    summary: 'Lists all genuine tokens known',
  }),
  getTokensPricesAll: oc.route({
    method: 'GET',
    path: '/tokens/prices/all',
    tags: ['tokenPrices'],
    summary: 'Lists all token prices and available volume',
  }),
  getTokensPricesTokenId: oc
    .route({
      method: 'GET',
      path: '/tokens/prices/{tokenId}',
      tags: ['tokenPrices'],
      summary: 'Lists price and available volume for a certain token',
    })
    .input(z.object({ tokenId: z.string() })),
}
