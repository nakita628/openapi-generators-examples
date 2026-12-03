import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tspRouter = t.router({
  getTsp: t.procedure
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
        tsp_provider: z
          .string()
          .meta({ description: 'Telephony Service Provider.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTsp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
