import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ boxId: v.string() })),
  getCreatebabelAddress: oc
    .route({
      method: 'GET',
      path: '/createbabel/{address}',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(
      v.object({
        address: v.string(),
        tokenId: v.string(),
        ergAmount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tokenAmount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    .input(v.record(v.string(), v.object({}))),
  postMosaikBabelfeeNewofferNewInput: oc
    .route({
      method: 'POST',
      path: '/mosaik/babelfee/newoffer/new-input',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(v.record(v.string(), v.object({}))),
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
    .input(v.object({ p2pkaddress: v.string() })),
  getMosaikTokenburn: oc.route({
    method: 'GET',
    path: '/mosaik/tokenburn',
    tags: ['token-burn-controller'],
  }),
  getMosaikTokenburnGetUuid: oc
    .route({ method: 'GET', path: '/mosaik/tokenburn/get/{uuid}', tags: ['token-burn-controller'] })
    .input(v.object({ uuid: v.string() })),
  postMosaikTokenburnPrepare: oc
    .route({ method: 'POST', path: '/mosaik/tokenburn/prepare', tags: ['token-burn-controller'] })
    .input(v.record(v.string(), v.object({}))),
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
    .input(v.object({ requestId: v.string() })),
  getPeersList: oc
    .route({
      method: 'GET',
      path: '/peers/list',
      tags: ['peerDetection'],
      summary: 'Lists known peers sorted by block height',
    })
    .input(
      v.object({
        unreachable: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        closedApi: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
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
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        address: v.string(),
        checkRate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        executionFee: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    ),
  getSigrsvExchangeAmountInfo: oc
    .route({
      method: 'GET',
      path: '/sigrsv/exchange/{amount}/info',
      tags: ['ageUsd'],
      summary: 'Calculates SigRSV exchange',
    })
    .input(
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        address: v.string(),
        checkRate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        executionFee: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    ),
  getSigusdExchangeAmountInfo: oc
    .route({
      method: 'GET',
      path: '/sigusd/exchange/{amount}/info',
      tags: ['ageUsd'],
      summary: 'Calculates SigUSD exchange',
    })
    .input(
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
    .input(v.object({ tokenId: v.string(), tokenName: v.string() })),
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
    .input(v.object({ tokenId: v.string() })),
}
