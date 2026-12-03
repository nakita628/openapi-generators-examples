import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BulkCredentialRequestSchema,
  ErrorSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardRegistrationSchema,
  SimpleSIMCardSchema,
} from '../components'

export const postActionsBulkTelephonyCredentials = os
  .route({
    method: 'POST',
    path: '/actions/bulk/telephony_credentials',
    tags: ['Bulk Credentials'],
    summary: 'Creates several credentials',
    description: 'Creates several credentials in bulk.',
    successStatus: 201,
    successDescription: 'Successful response for Bulk credential requests',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActionsBulkTelephonyCredentials = os
  .route({
    method: 'DELETE',
    path: '/actions/bulk/telephony_credentials',
    tags: ['Bulk Credentials'],
    summary: 'Delete several credentials',
    description: 'Delete several credentials in bulk.',
    successStatus: 201,
    successDescription: 'Successful response for Bulk credential requests',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchActionsBulkTelephonyCredentials = os
  .route({
    method: 'PATCH',
    path: '/actions/bulk/telephony_credentials',
    tags: ['Bulk Credentials'],
    summary: 'Update several credentials',
    description: 'Update several credentials in bulk.',
    successStatus: 201,
    successDescription: 'Successful response for Bulk credential requests',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putActionsNetworkPreferencesSimCards = os
  .route({
    method: 'PUT',
    path: '/actions/network_preferences/sim_cards',
    tags: ['SIM Cards'],
    summary: 'Bulk Network Preferences for SIM cards',
    description:
      'This API allows dispatching the same operation described for the PUT sim_cards/:sim_card_id/network_preferences API for multiple SIM cards at once.<br/><br/>\nAlthough, a SIM card network preference may fail individually under any validation triggered as a consequence of its state. For example, a SIM can\'t have an in-progress OTA update for applying a Network Preference, so they\'ll fail when requested in this API. In that scenario, the specific error will be present in the response along with the successful definitions in the "errors" response node.\n',
    successStatus: 202,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionsRegisterSimCards = os
  .route({
    method: 'POST',
    path: '/actions/register/sim_cards',
    tags: ['SIM Cards'],
    summary: 'Register SIM cards',
    description:
      "Register the SIM cards associated with the provided registration codes to the current user's account.<br/><br/>\nIf <code>sim_card_group_id</code> is provided, the SIM cards will be associated with that group. Otherwise, the default group for the current user will be used.<br/><br/>\n",
    successStatus: 202,
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionsActionTelephonyCredentials = os
  .route({
    method: 'POST',
    path: '/actions/{action}/telephony_credentials',
    tags: ['Bulk Credentials'],
    summary:
      'Perform activate or deactivate action on all credentials filtered by the provided tag.',
    description:
      'Perform activate or deactivate action on all credentials filtered by the provided tag. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
    successDescription: 'Successful response for Bulk credential requests',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
