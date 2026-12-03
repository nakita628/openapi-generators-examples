import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AcatsContraAccountDetailsSchema,
  AcatsDtccStatusSchema,
  AcatsDtccTransferTypeSchema,
  AcatsInitiateTransferDetailsSchema,
  AcatsInitiateTransferResponseSchema,
  AcatsListAssetsResponseSchema,
  AcatsListContraBrokersResponseSchema,
  AcatsListTransfersResponseSchema,
  AcatsPageTokenSchema,
  AcatsSortDirectionSchema,
  AcatsTimestampSchema,
  AcatsTransferDirectionSchema,
  AcatsTransferSchema,
  AcatsTransferStatusSchema,
} from '../components'

export const getV1beta1Acats = os
  .route({
    method: 'GET',
    path: '/v1beta1/acats',
    tags: ['ACATS'],
    summary: 'List transfers',
    description:
      'List all incoming and outgoing transfers, for all accounts. The list may include transfers not initiated using this API. The list is paginated: use the `page_token` query parameter with the value returned in the response to continue listing transfers.',
  })
  .input(
    type({
      'account_number?': type('string'),
      'transfer_type?': AcatsDtccTransferTypeSchema,
      'transfer_direction?': AcatsTransferDirectionSchema,
      'transfer_status?': AcatsTransferStatusSchema,
      'dtcc_status?': AcatsDtccStatusSchema,
      'contra_broker_number?': type('string'),
      'since?': AcatsTimestampSchema,
      'until?': AcatsTimestampSchema,
      'sort_direction?': AcatsSortDirectionSchema,
      'sort_by?': type(
        "'account_number' | 'total_transfer_value' | 'created_at' | 'contra_account_number' | 'contra_broker_number' | 'external_transfer_id' | 'settled_at' | 'status' | 'transfer_type' | 'updated_at'",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page_token?': AcatsPageTokenSchema,
    }),
  )
  .output(AcatsListTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AcatsAccountId = os
  .route({
    method: 'GET',
    path: '/v1beta1/acats/{account_id}',
    tags: ['ACATS'],
    summary: 'List transfers for an account',
    description:
      'List all incoming and outgoing transfers where the account was one of the parties. The list may include transfers not initiated using this API. By default, the response includes all transfers for the account for backwards compatibility. To paginate results, provide the `limit` query parameter and use the `page_token` value returned in the response to continue listing transfers.',
  })
  .input(
    type({
      account_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page_token?': AcatsPageTokenSchema,
    }),
  )
  .output(AcatsListTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1AcatsAccountId = os
  .route({
    method: 'POST',
    path: '/v1beta1/acats/{account_id}',
    tags: ['ACATS'],
    summary: 'Initiate an incoming transfer',
    description:
      'This endpoint allows you to create new incoming ACATS requests. We currently support full and partial transfer types, for US equities and cash. Note that after submitting a request, it might take some time for the transfer to show up on the other endpoints. Transfers are not immediately sent to DTCC, and will appear in the `PENDING` state initially.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      account_id: type('string.uuid'),
      contra_account_details: AcatsContraAccountDetailsSchema,
      ip_address: type('string').describe(
        'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
      ),
      signed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
      ),
      transfer_details: AcatsInitiateTransferDetailsSchema,
      'validate_account_number?': type('boolean').describe(
        "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
      ),
    }),
  )
  .output(AcatsInitiateTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AcatsAccountIdAcatsId = os
  .route({
    method: 'GET',
    path: '/v1beta1/acats/{account_id}/{acats_id}',
    tags: ['ACATS'],
    summary: 'Get transfer details',
    description:
      'Includes the same information returned by the list transfers endpoints, but for just one transfer.',
  })
  .input(type({ account_id: type('string.uuid'), acats_id: type('string.uuid') }))
  .output(AcatsTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AcatsAccountIdAcatsIdAssets = os
  .route({
    method: 'GET',
    path: '/v1beta1/acats/{account_id}/{acats_id}/assets',
    tags: ['ACATS'],
    summary: 'List assets for a transfer',
    description:
      'Assets are only available for partial transfers and for transfers where the deliverer has already responded with the list of assets. The asset list may change as the transfer is updated by the deliverer, all the way up until the transfer settles.',
  })
  .input(type({ account_id: type('string.uuid'), acats_id: type('string.uuid') }))
  .output(AcatsListAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1AcatsContrabrokers = os
  .route({
    method: 'GET',
    path: '/v1beta1/acats/contrabrokers',
    tags: ['ACATS'],
    summary: 'List contra brokers',
    description:
      'This information is provided based on the latest ACATS Participant Master File, and contains the DTCC account numbers of valid contra brokers. Only participants that are either brokers or banks are returned. These numbers are the valid values for the `broker_number` property that is required for initiating transfers.',
  })
  .output(AcatsListContraBrokersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1LogosSymbol = os
  .route({
    method: 'GET',
    path: '/v1beta1/logos/{symbol}',
    tags: ['Logos'],
    summary: 'Get Logo',
    description:
      "Alpaca's Logo API serves uniform logo images for select stock and crypto symbols.\n\nNote: For Logo API pricing details, reach out to sales@alpaca.markets\n\nThe API response will return the raw image as a binary",
    successDescription: 'The API response will return the raw image as a binary',
  })
  .input(type({ symbol: type('string'), 'placeholder?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
