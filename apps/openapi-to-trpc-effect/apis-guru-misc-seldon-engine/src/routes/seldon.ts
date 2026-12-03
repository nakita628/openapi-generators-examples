import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefaultDataSchema, MetaSchema, SeldonMessageSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const seldonRouter = t.router({
  postSeldonNamespaceDeploymentApiV10Feedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
          deployment: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
          request: Schema.optionalKey(SeldonMessageSchema),
          response: Schema.optionalKey(SeldonMessageSchema),
          reward: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          truth: Schema.optionalKey(SeldonMessageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeldonNamespaceDeploymentApiV10Predictions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
          deployment: Schema.String.check(
            Schema.isPattern(/^.{1,2097152}/),
            Schema.makeFilter((input) => [...input].length <= 2097152, {
              expected: 'a string of at most 2097152 characters',
            }),
          ),
          binData: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.{1,2097152}/),
              Schema.makeFilter((input) => [...input].length <= 2097152, {
                expected: 'a string of at most 2097152 characters',
              }),
            ),
          ),
          data: Schema.optionalKey(DefaultDataSchema),
          meta: Schema.optionalKey(MetaSchema),
          status: Schema.optionalKey(StatusSchema),
          strData: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.{1,2097152}/),
              Schema.makeFilter((input) => [...input].length <= 2097152, {
                expected: 'a string of at most 2097152 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
