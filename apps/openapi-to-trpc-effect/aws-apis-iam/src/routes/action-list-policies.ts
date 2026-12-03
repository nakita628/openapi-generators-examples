import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionListPoliciesRouter = t.router({
  getActionListPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Scope: Schema.optionalKey(Schema.Literals(['All', 'AWS', 'Local'])),
          OnlyAttached: Schema.optionalKey(Schema.Boolean),
          PathPrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          PolicyUsageFilter: Schema.optionalKey(
            Schema.Literals(['PermissionsPolicy', 'PermissionsBoundary']).annotate({
              description:
                '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
            }),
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
          MaxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          Action: Schema.Literal('ListPolicies'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxItems: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListPolicies'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
