import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BulkCredentialRequestSchema,
  ErrorSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardRegistrationSchema,
  SimpleSIMCardSchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  postActionsBulkTelephonyCredentials: t.procedure
    .input(BulkCredentialRequestSchema)
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsBulkTelephonyCredentials: t.procedure
    .input(z.object({ 'filter[tag]': z.string() }))
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionsBulkTelephonyCredentials: t.procedure
    .input(
      z.object({
        'filter[tag]': z.string(),
        amount: z
          .int()
          .meta({
            description:
              'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
            examples: [100],
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({
            description: 'Identifies the connection this credential is associated with.',
            examples: ['1234567890'],
          }),
        name: z
          .string()
          .meta({
            description: 'A default name for all credentials.',
            examples: ['Default Credentials'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
            examples: ['My Credentials'],
          }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsNetworkPreferencesSimCards: t.procedure
    .input(
      z.object({
        mobile_operator_networks_preferences:
          MobileOperatorNetworksPreferencesRequestSchema.exactOptional(),
        sim_card_ids: z
          .array(z.uuid())
          .meta({
            examples: [
              ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
          .meta({ description: 'Multi requested SIM cards network preferences.' })
          .exactOptional(),
        errors: z.array(ErrorSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsRegisterSimCards: t.procedure
    .input(SIMCardRegistrationSchema)
    .output(
      z.object({
        data: z
          .array(SimpleSIMCardSchema)
          .meta({ description: 'Successfully registered SIM cards.' })
          .exactOptional(),
        errors: z.array(ErrorSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsActionTelephonyCredentials: t.procedure
    .input(z.object({ action: z.enum(['activate', 'deactivate']), 'filter[tag]': z.string() }))
    .output(
      z.object({
        data: z
          .object({
            credentials: z
              .int()
              .meta({ description: 'Amount of credentials affected', examples: [0] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
