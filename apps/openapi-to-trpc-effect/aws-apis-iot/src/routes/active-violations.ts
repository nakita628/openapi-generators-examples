import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListActiveViolationsResponseSchema } from '../components'

const t = initTRPC.create()

export const activeViolationsRouter = t.router({
  getActiveViolations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thingName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          securityProfileName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          behaviorCriteriaType: Schema.optionalKey(
            Schema.Literals(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']),
          ),
          listSuppressedAlerts: Schema.optionalKey(Schema.Boolean),
          verificationState: Schema.optionalKey(
            Schema.Literals(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListActiveViolationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
