import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionEstimateTemplateCostRouter = t.router({
  getActionEstimateTemplateCost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateBody: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          TemplateURL: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          Parameters: Schema.optionalKey(Schema.Array(ParameterSchema)),
          Action: Schema.Literal('EstimateTemplateCost'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEstimateTemplateCost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('EstimateTemplateCost'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
