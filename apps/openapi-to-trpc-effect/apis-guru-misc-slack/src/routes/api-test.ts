import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const apiTestRouter = t.router({
  getApiTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.String),
          foo: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['ok'].includes(key) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
              ),
            ),
          )
          .annotate({ description: 'Schema for successful response api.test method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
