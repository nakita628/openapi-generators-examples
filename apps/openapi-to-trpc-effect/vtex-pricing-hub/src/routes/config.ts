import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const configRouter = t.router({
  putConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
          }),
          appName: Schema.String.annotate({
            description: 'Name of the app that communicates with the external pricing source',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
