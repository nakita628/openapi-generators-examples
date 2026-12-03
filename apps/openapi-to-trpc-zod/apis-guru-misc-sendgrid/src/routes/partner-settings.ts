import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PartnerSettingsNewRelicSchema } from '../components'

const t = initTRPC.create()

export const partnerSettingsRouter = t.router({
  getPartnerSettings: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        result: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ description: 'A description of this partner setting.' }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerSettingsNewRelic: t.procedure.output(PartnerSettingsNewRelicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPartnerSettingsNewRelic: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
