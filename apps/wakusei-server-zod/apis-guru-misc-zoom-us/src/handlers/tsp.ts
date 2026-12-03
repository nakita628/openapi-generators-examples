import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      dial_in_number_unrestricted: z
        .boolean()
        .meta({
          description:
            "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
        })
        .exactOptional(),
      dial_in_numbers: z
        .array(
          z.object({
            code: z.string().meta({ description: 'Country Code' }).exactOptional(),
            number: z
              .string()
              .max(16)
              .meta({ description: 'Dial-in number, length is less than 16' })
              .exactOptional(),
            type: z.string().meta({ description: 'Dial-in number type.' }).exactOptional(),
          }),
        )
        .exactOptional(),
      enable: z
        .boolean()
        .meta({ description: 'Enable Telephony Service Provider for account users.' })
        .exactOptional(),
      master_account_setting_extended: z
        .boolean()
        .meta({
          description:
            'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
        })
        .exactOptional(),
      modify_credential_forbidden: z
        .boolean()
        .meta({
          description:
            'Control restriction on account users being able to modify their TSP credentials.',
        })
        .exactOptional(),
      tsp_bridge: z
        .enum(['US_TSP_TB', 'EU_TSP_TB'])
        .meta({ description: 'Telephony bridge zone' })
        .exactOptional(),
      tsp_enabled: z
        .boolean()
        .meta({
          description:
            'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
        })
        .exactOptional(),
      tsp_provider: z.string().meta({ description: 'Telephony Service Provider.' }).exactOptional(),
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
    z.object({
      dial_in_number_unrestricted: z
        .boolean()
        .meta({
          description:
            "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
        })
        .exactOptional(),
      enable: z
        .boolean()
        .meta({ description: 'Enable 3rd party audio conferencing for account users' })
        .exactOptional(),
      master_account_setting_extended: z
        .boolean()
        .meta({
          description:
            'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
        })
        .exactOptional(),
      modify_credential_forbidden: z
        .boolean()
        .meta({
          description:
            'Control restriction on account users being able to modify their TSP credentials.',
        })
        .exactOptional(),
      tsp_bridge: z
        .enum(['US_TSP_TB', 'EU_TSP_TB'])
        .meta({ description: 'Telephony bridge' })
        .exactOptional(),
      tsp_enabled: z
        .boolean()
        .meta({
          description:
            'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
        })
        .exactOptional(),
      tsp_provider: z
        .string()
        .meta({ description: '3rd party audio conferencing provider' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
