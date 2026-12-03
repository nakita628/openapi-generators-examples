import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const parameterExamplesRouter = t.router({
  getParameterExamplesParam1Param2: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameterExamplesParam1Param2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param1: Schema.String,
          param2: Schema.String,
          id: Schema.optionalKey(Schema.Number),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchParameterExamplesParam1Param2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param1: Schema.String,
          param2: Schema.String,
          param3: Schema.optionalKey(Schema.String),
          param4: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number),
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
