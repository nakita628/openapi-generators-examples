import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tspRouter = t.router({
  getTsp: t.procedure
    .output(
      v.partial(
        v.object({
          dial_in_number_unrestricted: v.pipe(
            v.boolean(),
            v.description(
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            ),
          ),
          dial_in_numbers: v.array(
            v.partial(
              v.object({
                code: v.pipe(v.string(), v.description('Country Code')),
                number: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(16)),
                  v.description('Dial-in number, length is less than 16'),
                ),
                type: v.pipe(v.string(), v.description('Dial-in number type.')),
              }),
            ),
          ),
          enable: v.pipe(
            v.boolean(),
            v.description('Enable Telephony Service Provider for account users.'),
          ),
          master_account_setting_extended: v.pipe(
            v.boolean(),
            v.description(
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            ),
          ),
          modify_credential_forbidden: v.pipe(
            v.boolean(),
            v.description(
              'Control restriction on account users being able to modify their TSP credentials.',
            ),
          ),
          tsp_bridge: v.pipe(
            v.picklist(['US_TSP_TB', 'EU_TSP_TB']),
            v.description('Telephony bridge zone'),
          ),
          tsp_enabled: v.pipe(
            v.boolean(),
            v.description(
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            ),
          ),
          tsp_provider: v.pipe(v.string(), v.description('Telephony Service Provider.')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTsp: t.procedure
    .input(
      v.partial(
        v.object({
          dial_in_number_unrestricted: v.pipe(
            v.boolean(),
            v.description(
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            ),
          ),
          enable: v.pipe(
            v.boolean(),
            v.description('Enable 3rd party audio conferencing for account users'),
          ),
          master_account_setting_extended: v.pipe(
            v.boolean(),
            v.description(
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            ),
          ),
          modify_credential_forbidden: v.pipe(
            v.boolean(),
            v.description(
              'Control restriction on account users being able to modify their TSP credentials.',
            ),
          ),
          tsp_bridge: v.pipe(
            v.picklist(['US_TSP_TB', 'EU_TSP_TB']),
            v.description('Telephony bridge'),
          ),
          tsp_enabled: v.pipe(
            v.boolean(),
            v.description(
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            ),
          ),
          tsp_provider: v.pipe(v.string(), v.description('3rd party audio conferencing provider')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
