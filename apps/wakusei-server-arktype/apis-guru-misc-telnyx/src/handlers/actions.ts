import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'data?': type({
        'credentials?': type('number.integer').describe('Amount of credentials affected'),
      }),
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
  .input(type({ 'filter[tag]': type('string') }))
  .output(
    type({
      'data?': type({
        'credentials?': type('number.integer').describe('Amount of credentials affected'),
      }),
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
    type({
      'filter[tag]': type('string'),
      'amount?': type('number.integer').describe(
        'Amount of credentials to be created. A single tag can hold at maximum 1000 credentials',
      ),
      connection_id: type('string').describe(
        'Identifies the connection this credential is associated with.',
      ),
      'name?': type('string').describe('A default name for all credentials.'),
      tag: type('string').describe(
        'Tags a credential for bulk operations. A single tag can hold at maximum 1000 credentials.',
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'credentials?': type('number.integer').describe('Amount of credentials affected'),
      }),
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
    type({
      'mobile_operator_networks_preferences?': MobileOperatorNetworksPreferencesRequestSchema,
      'sim_card_ids?': 'string.uuid[]',
    }),
  )
  .output(
    type({
      'data?': type(SIMCardNetworkPreferenceWithOTAUpdatesSchema)
        .array()
        .describe('Multi requested SIM cards network preferences.'),
      'errors?': type(ErrorSchema).array(),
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
    type({
      'data?': type(SimpleSIMCardSchema).array().describe('Successfully registered SIM cards.'),
      'errors?': type(ErrorSchema).array(),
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
  .input(type({ action: type("'activate' | 'deactivate'"), 'filter[tag]': type('string') }))
  .output(
    type({
      'data?': type({
        'credentials?': type('number.integer').describe('Amount of credentials affected'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
