import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploadsPresign: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            fields: Schema.StructWithRest(
              Schema.Struct({
                key: Schema.String,
                policy: Schema.String,
                'x-amz-algorithm': Schema.String,
                'x-amz-credential': Schema.String,
                'x-amz-date': Schema.String,
                'x-amz-signature': Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'key',
                    'policy',
                    'x-amz-algorithm',
                    'x-amz-credential',
                    'x-amz-date',
                    'x-amz-signature',
                  ].includes(key),
                ),
              ),
            ),
            headers: Schema.Struct({}),
            method: Schema.optionalKey(Schema.Literal('post')),
            url: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['fields', 'headers', 'method', 'url'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
