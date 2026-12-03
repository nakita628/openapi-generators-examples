import { os } from '@orpc/server'
import * as z from 'zod'
import { PartnerSettingsNewRelicSchema } from '../components'

export const getPartnerSettings = os
  .route({
    method: 'GET',
    path: '/partner_settings',
    tags: ['Settings - Partner'],
    summary: 'Returns a list of all partner settings.',
    description:
      '**This endpoint allows you to retrieve a list of all partner settings that you can enable.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .array(
          z.object({
            description: z.string().meta({ description: 'A description of this partner setting.' }),
            enabled: z
              .boolean()
              .meta({ description: 'Indicates if this partner setting has been enabled.' }),
            name: z.string().meta({ description: 'The name of the partner setting.' }),
            title: z.string().meta({ description: 'The title of the partner.' }),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPartnerSettingsNewRelic = os
  .route({
    method: 'GET',
    path: '/partner_settings/new_relic',
    tags: ['Settings - Partner'],
    summary: 'Returns all New Relic partner settings.',
    description:
      '**This endpoint allows you to retrieve your current New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
  })
  .output(PartnerSettingsNewRelicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPartnerSettingsNewRelic = os
  .route({
    method: 'PATCH',
    path: '/partner_settings/new_relic',
    tags: ['Settings - Partner'],
    summary: 'Updates New Relic partner settings.',
    description:
      '**This endpoint allows you to update or change your New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
  })
  .input(
    z
      .object({
        enable_subuser_statistics: z
          .boolean()
          .meta({
            description:
              'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Indicates if this partner setting is enabled.' })
          .exactOptional(),
        license_key: z
          .string()
          .meta({ description: 'The license key for your New Relic account.' })
          .exactOptional(),
      })
      .meta({ examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] }),
  )
  .output(PartnerSettingsNewRelicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
