import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Acats: t.procedure
    .input(
      z.object({
        account_number: z.string().exactOptional(),
        transfer_type: AcatsDtccTransferTypeSchema.exactOptional(),
        transfer_direction: AcatsTransferDirectionSchema.exactOptional(),
        transfer_status: AcatsTransferStatusSchema.exactOptional(),
        dtcc_status: AcatsDtccStatusSchema.exactOptional(),
        contra_broker_number: z.string().exactOptional(),
        since: AcatsTimestampSchema.exactOptional(),
        until: AcatsTimestampSchema.exactOptional(),
        sort_direction: AcatsSortDirectionSchema.exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .default('created_at')
          .exactOptional(),
        limit: z.int32().exactOptional(),
        page_token: AcatsPageTokenSchema.exactOptional(),
      }),
    )
    .output(AcatsListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        limit: z.int32().exactOptional(),
        page_token: AcatsPageTokenSchema.exactOptional(),
      }),
    )
    .output(AcatsListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1AcatsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        contra_account_details: AcatsContraAccountDetailsSchema,
        ip_address: z
          .string()
          .meta({
            description:
              'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
            examples: ['203.0.113.42'],
          }),
        signed_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
            examples: ['2026-04-29T13:00:00Z'],
          }),
        transfer_details: AcatsInitiateTransferDetailsSchema,
        validate_account_number: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
          })
          .exactOptional(),
      }),
    )
    .output(AcatsInitiateTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountIdAcatsId: t.procedure
    .input(z.object({ account_id: z.uuid(), acats_id: z.uuid() }))
    .output(AcatsTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsAccountIdAcatsIdAssets: t.procedure
    .input(z.object({ account_id: z.uuid(), acats_id: z.uuid() }))
    .output(AcatsListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1AcatsContrabrokers: t.procedure
    .output(AcatsListContraBrokersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1LogosSymbol: t.procedure
    .input(z.object({ symbol: z.string(), placeholder: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
