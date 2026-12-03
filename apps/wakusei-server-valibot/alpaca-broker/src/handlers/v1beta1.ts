import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      account_number: v.optional(v.string()),
      transfer_type: v.optional(AcatsDtccTransferTypeSchema),
      transfer_direction: v.optional(AcatsTransferDirectionSchema),
      transfer_status: v.optional(AcatsTransferStatusSchema),
      dtcc_status: v.optional(AcatsDtccStatusSchema),
      contra_broker_number: v.optional(v.string()),
      since: v.optional(AcatsTimestampSchema),
      until: v.optional(AcatsTimestampSchema),
      sort_direction: v.optional(AcatsSortDirectionSchema),
      sort_by: v.optional(
        v.optional(
          v.picklist([
            'account_number',
            'total_transfer_value',
            'created_at',
            'contra_account_number',
            'contra_broker_number',
            'external_transfer_id',
            'settled_at',
            'status',
            'transfer_type',
            'updated_at',
          ]),
          'created_at',
        ),
      ),
      limit: v.optional(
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
      ),
      page_token: v.optional(AcatsPageTokenSchema),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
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
      ),
      page_token: v.optional(AcatsPageTokenSchema),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      contra_account_details: AcatsContraAccountDetailsSchema,
      ip_address: v.pipe(
        v.string(),
        v.description(
          'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
        ),
        v.metadata({ examples: ['203.0.113.42'] }),
      ),
      signed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
        ),
        v.metadata({ examples: ['2026-04-29T13:00:00Z'] }),
      ),
      transfer_details: AcatsInitiateTransferDetailsSchema,
      validate_account_number: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
          ),
        ),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      acats_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      acats_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(v.object({ symbol: v.string(), placeholder: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
