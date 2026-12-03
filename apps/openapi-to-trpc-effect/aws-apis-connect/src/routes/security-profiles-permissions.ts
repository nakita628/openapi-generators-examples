import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSecurityProfilePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesPermissionsRouter = t.router({
  getSecurityProfilesPermissionsInstanceIdSecurityProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SecurityProfileId: Schema.String,
          InstanceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSecurityProfilePermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
