import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            credentials: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of credentials affected'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ 'filter[tag]': v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            credentials: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of credentials affected'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      'filter[tag]': v.string(),
      amount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      connection_id: v.pipe(
        v.string(),
        v.description('Identifies the connection this credential is associated with.'),
        v.metadata({ examples: ['1234567890'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A default name for all credentials.'),
          v.metadata({ examples: ['Default Credentials'] }),
        ),
      ),
      tag: v.pipe(
        v.string(),
        v.description(
          'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
        v.metadata({ examples: ['My Credentials'] }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            credentials: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of credentials affected'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        mobile_operator_networks_preferences: MobileOperatorNetworksPreferencesRequestSchema,
        sim_card_ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.metadata({
            examples: [
              ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
            ],
          }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
          v.description('Multi requested SIM cards network preferences.'),
        ),
        errors: v.array(ErrorSchema),
      }),
    ),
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
    v.partial(
      v.object({
        data: v.pipe(
          v.array(SimpleSIMCardSchema),
          v.description('Successfully registered SIM cards.'),
        ),
        errors: v.array(ErrorSchema),
      }),
    ),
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
  .input(v.object({ action: v.picklist(['activate', 'deactivate']), 'filter[tag]': v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            credentials: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of credentials affected'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
