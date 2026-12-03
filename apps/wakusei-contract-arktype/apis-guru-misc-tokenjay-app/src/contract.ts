import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ boxId: type('string') })),
  getCreatebabelAddress: oc
    .route({
      method: 'GET',
      path: '/createbabel/{address}',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(
      type({
        address: type('string'),
        tokenId: type('string'),
        ergAmount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tokenAmount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    .input(type({ '[string]': type({}) })),
  postMosaikBabelfeeNewofferNewInput: oc
    .route({
      method: 'POST',
      path: '/mosaik/babelfee/newoffer/new-input',
      tags: ['babel-fee-new-offer-controller'],
    })
    .input(type({ '[string]': type({}) })),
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
    .input(type({ p2pkaddress: type('string') })),
  getMosaikTokenburn: oc.route({
    method: 'GET',
    path: '/mosaik/tokenburn',
    tags: ['token-burn-controller'],
  }),
  getMosaikTokenburnGetUuid: oc
    .route({ method: 'GET', path: '/mosaik/tokenburn/get/{uuid}', tags: ['token-burn-controller'] })
    .input(type({ uuid: type('string') })),
  postMosaikTokenburnPrepare: oc
    .route({ method: 'POST', path: '/mosaik/tokenburn/prepare', tags: ['token-burn-controller'] })
    .input(type({ '[string]': type({}) })),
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
    .input(type({ requestId: type('string') })),
  getPeersList: oc
    .route({
      method: 'GET',
      path: '/peers/list',
      tags: ['peerDetection'],
      summary: 'Lists known peers sorted by block height',
    })
    .input(
      type({
        'unreachable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'closedApi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        address: type('string'),
        'checkRate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'executionFee?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        address: type('string'),
        'checkRate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'executionFee?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        amount: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    .input(type({ tokenId: type('string'), tokenName: type('string') })),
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
    .input(type({ tokenId: type('string') })),
}
