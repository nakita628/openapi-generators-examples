import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const cryptoRouter = t.router({
  getCryptoV1Exchanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'If present, this value can be used to fetch the next page.',
            }),
          ),
          request_id: Schema.String.annotate({
            description: 'A request id assigned by the server.',
          }),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description:
                  'Numeric identifier for the cryptocurrency exchange or trading platform.',
              }),
              name: Schema.String.annotate({
                description:
                  'Full official name of the cryptocurrency exchange or digital asset trading platform.',
              }),
              type: Schema.String.annotate({
                description:
                  "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Official website URL of the cryptocurrency exchange.',
                }),
              ),
            }),
          ).annotate({ description: 'The results for this request.' }),
          status: Schema.Literal('OK').annotate({
            description: "The status of this request's response.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
