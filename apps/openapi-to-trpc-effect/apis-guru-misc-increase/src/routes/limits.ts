import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

const t = initTRPC.create()

export const limitsRouter = t.router({
  getLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
          model_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The model to retrieve limits for.' }),
          ),
          status: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The status to retrieve limits for.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LimitListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLimits: t.procedure
    .input(Schema.toStandardSchemaV1(CreateALimitParametersSchema))
    .output(Schema.toStandardSchemaV1(LimitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLimitsLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String.annotate({
            description: 'The identifier of the Limit to retrieve.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLimitsLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String.annotate({ description: 'The limit to update.' }),
          status: Schema.Literals(['inactive', 'active']).annotate({
            description: 'The status to update the limit with.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LimitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
