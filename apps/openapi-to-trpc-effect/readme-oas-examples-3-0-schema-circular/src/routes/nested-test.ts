import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const nestedTestRouter = t.router({
  putNestedTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          foo: Schema.optionalKey(Schema.String),
          arr: Schema.optionalKey(
            Schema.Array(
              Schema.Array(
                Schema.Array(
                  Schema.Array(
                    Schema.Array(
                      Schema.Array(Schema.Array(Schema.Array(Schema.Array(Schema.String)))),
                    ),
                  ),
                ),
              ),
            ),
          ),
          obj: Schema.optionalKey(
            Schema.Struct({
              ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
                Schema.optionalKey(
                  Schema.Struct({
                    fooa: Schema.optionalKey(
                      Schema.Struct({
                        'foob:': Schema.optionalKey(
                          Schema.Struct({ fooc: Schema.optionalKey(Schema.String) }),
                        ),
                      }),
                    ),
                  }),
                ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
