import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const tspRouter = t.router({
  getTsp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dial_in_number_unrestricted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            }),
          ),
          dial_in_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String.annotate({ description: 'Country Code' })),
                number: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 16, {
                      expected: 'a string of at most 16 characters',
                    }),
                  ).annotate({ description: 'Dial-in number, length is less than 16' }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Dial-in number type.' }),
                ),
              }),
            ),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable Telephony Service Provider for account users.',
            }),
          ),
          master_account_setting_extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            }),
          ),
          modify_credential_forbidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Control restriction on account users being able to modify their TSP credentials.',
            }),
          ),
          tsp_bridge: Schema.optionalKey(
            Schema.Literals(['US_TSP_TB', 'EU_TSP_TB']).annotate({
              description: 'Telephony bridge zone',
            }),
          ),
          tsp_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            }),
          ),
          tsp_provider: Schema.optionalKey(
            Schema.String.annotate({ description: 'Telephony Service Provider.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTsp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dial_in_number_unrestricted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            }),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable 3rd party audio conferencing for account users',
            }),
          ),
          master_account_setting_extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            }),
          ),
          modify_credential_forbidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Control restriction on account users being able to modify their TSP credentials.',
            }),
          ),
          tsp_bridge: Schema.optionalKey(
            Schema.Literals(['US_TSP_TB', 'EU_TSP_TB']).annotate({
              description: 'Telephony bridge',
            }),
          ),
          tsp_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            }),
          ),
          tsp_provider: Schema.optionalKey(
            Schema.String.annotate({ description: '3rd party audio conferencing provider' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
