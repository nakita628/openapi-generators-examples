import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetOrganizationsAccessReportRouter = t.router({
  getActionGetOrganizationsAccessReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          JobId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          MaxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          Marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\u0020-\u00FF]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 320, {
                expected: 'a string of at most 320 characters',
              }),
            ),
          ),
          SortKey: Schema.optionalKey(
            Schema.Literals([
              'SERVICE_NAMESPACE_ASCENDING',
              'SERVICE_NAMESPACE_DESCENDING',
              'LAST_AUTHENTICATED_TIME_ASCENDING',
              'LAST_AUTHENTICATED_TIME_DESCENDING',
            ]),
          ),
          Action: Schema.Literal('GetOrganizationsAccessReport'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetOrganizationsAccessReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetOrganizationsAccessReport'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
