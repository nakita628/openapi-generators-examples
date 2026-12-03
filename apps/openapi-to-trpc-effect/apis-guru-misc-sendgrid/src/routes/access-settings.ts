import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IpAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const accessSettingsRouter = t.router({
  getAccessSettingsActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.Array(
            Schema.Struct({
              allowed: Schema.Boolean.annotate({
                description: 'Indicates if the IP address was granted access to the account.',
              }),
              auth_method: Schema.String.annotate({
                description: 'The authentication method used when attempting access.',
              }),
              first_at: Schema.Number.check(Schema.isInt()).annotate({
                description: 'A Unix timestamp indicating when the first access attempt was made.',
              }),
              ip: Schema.String.annotate({
                description: 'The IP addressed used during the access attempt.',
              }),
              last_at: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'A Unix timestamp indicating when the most recent access attempt was made',
              }),
              location: Schema.String.annotate({
                description: 'The geographic location from which the access attempt originated.',
              }),
            }),
          ).annotate({
            description:
              'An array containing the IPs that recently attempted to access your account.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelist: t.procedure
    .output(Schema.toStandardSchemaV1(IpAccessResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessSettingsWhitelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ips: Schema.Array(
            Schema.Struct({
              ip: Schema.String.annotate({ description: 'An IP address that you want to allow.' }),
            }),
          ).annotate({ description: 'An array containing the IP(s) you want to allow.' }),
        }).annotate({
          jsonSchemaExamples: [
            { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] },
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'An array of the IDs of the IP address that you want to remove from your allow list.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ ids: [1, 2, 3] }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelistRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IpAccessResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelistRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rule_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
