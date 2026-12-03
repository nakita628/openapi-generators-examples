import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAssessmentFrameworkShareRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const assessmentFrameworkShareRequestsRequestTypeRouter = t.router({
  getAssessmentFrameworkShareRequestsRequestType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestType: Schema.Literals(['SENT', 'RECEIVED']),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9+\/=]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Max results in the page.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssessmentFrameworkShareRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
