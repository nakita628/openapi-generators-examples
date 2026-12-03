import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ErrorSchema, SMSSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
            .annotate({ jsonSchemaExamples: ['json'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([SMSSchema, ErrorSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
