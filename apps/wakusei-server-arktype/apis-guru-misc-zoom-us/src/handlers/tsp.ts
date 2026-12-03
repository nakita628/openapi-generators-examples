import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTsp = os
  .route({
    method: 'GET',
    path: '/tsp',
    tags: ['TSP'],
    summary: "Get account's TSP information",
    description:
      'Get information on Telephony Service Provider on an account level.<br><br>\n**Scopes:** `tsp:read:admin` <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n**Prerequisites:**<br>\n* A Pro or a higher plan.',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nTSP account detail returned successfully.',
  })
  .output(
    type({
      'dial_in_number_unrestricted?': type('boolean').describe(
        "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
      ),
      'dial_in_numbers?': type(
        type({
          'code?': type('string').describe('Country Code'),
          'number?': type('string')
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe('Dial-in number, length is less than 16'),
          'type?': type('string').describe('Dial-in number type.'),
        }),
      ).array(),
      'enable?': type('boolean').describe('Enable Telephony Service Provider for account users.'),
      'master_account_setting_extended?': type('boolean').describe(
        'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
      ),
      'modify_credential_forbidden?': type('boolean').describe(
        'Control restriction on account users being able to modify their TSP credentials.',
      ),
      'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge zone'),
      'tsp_enabled?': type('boolean').describe(
        'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
      ),
      'tsp_provider?': type('string').describe('Telephony Service Provider.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTsp = os
  .route({
    method: 'PATCH',
    path: '/tsp',
    tags: ['TSP'],
    summary: "Update account's TSP information",
    description:
      'Update information of the Telephony Service Provider set up on an account.<br>\n**Prerequisites**:<br>\nTSP account option should be enabled.<br>\n**Scopes:** `tsp:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\nTSP Account updated.',
  })
  .input(
    type({
      'dial_in_number_unrestricted?': type('boolean').describe(
        "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
      ),
      'enable?': type('boolean').describe('Enable 3rd party audio conferencing for account users'),
      'master_account_setting_extended?': type('boolean').describe(
        'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
      ),
      'modify_credential_forbidden?': type('boolean').describe(
        'Control restriction on account users being able to modify their TSP credentials.',
      ),
      'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
      'tsp_enabled?': type('boolean').describe(
        'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
      ),
      'tsp_provider?': type('string').describe('3rd party audio conferencing provider'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
