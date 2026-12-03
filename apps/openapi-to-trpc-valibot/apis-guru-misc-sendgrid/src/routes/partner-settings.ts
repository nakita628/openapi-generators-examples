import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PartnerSettingsNewRelicSchema } from '../components'

const t = initTRPC.create()

export const partnerSettingsRouter = t.router({
  getPartnerSettings: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          result: v.array(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('A description of this partner setting.'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description('Indicates if this partner setting has been enabled.'),
              ),
              name: v.pipe(v.string(), v.description('The name of the partner setting.')),
              title: v.pipe(v.string(), v.description('The title of the partner.')),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPartnerSettingsNewRelic: t.procedure.output(PartnerSettingsNewRelicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPartnerSettingsNewRelic: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            enable_subuser_statistics: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates if this partner setting is enabled.'),
            ),
            license_key: v.pipe(
              v.string(),
              v.description('The license key for your New Relic account.'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }],
        }),
      ),
    )
    .output(PartnerSettingsNewRelicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
