import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UsAutocompletionsSchema } from '../components'

const t = initTRPC.create()

export const usAutocompletionsRouter = t.router({
  postUsAutocompletions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case: Schema.Literals(['upper', 'proper']).pipe(
            Schema.withDecodingDefault(Effect.succeed('upper')),
          ),
          valid_addresses: Schema.Literals([true, false]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          address_prefix: Schema.String.annotate({
            description: 'Only accepts numbers and street names in an alphanumeric format.\n',
          }),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
            }),
          ),
          zip_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
            }),
          ),
          geo_ip_sort: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsAutocompletionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
