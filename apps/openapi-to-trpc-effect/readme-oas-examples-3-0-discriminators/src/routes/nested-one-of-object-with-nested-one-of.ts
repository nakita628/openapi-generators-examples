import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

const t = initTRPC.create()

export const nestedOneOfObjectWithNestedOneOfRouter = t.router({
  patchNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            config: Schema.optionalKey(
              Schema.Union([Object1Schema, Object2Schema, Schema.Union([CatSchema, DogSchema])]),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['config'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
