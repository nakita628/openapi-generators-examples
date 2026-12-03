import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IpAddressRequestSchema, IpAddressSchema, IpAddressUpdateSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          managing_account: Schema.optionalKey(Schema.String),
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
          network_service: Schema.optionalKey(Schema.String),
          network_service_config: Schema.optionalKey(Schema.String),
          network_feature: Schema.optionalKey(Schema.String),
          network_feature_config: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fqdn: Schema.optionalKey(Schema.String),
          prefix_length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          valid_not_before: Schema.optionalKey(Schema.String),
          valid_not_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IpAddressSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(Schema.toStandardSchemaV1(IpAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(IpAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(IpAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: IpAddressUpdateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
              jsonSchemaExamples: ['23.142.52.0'],
            }),
          ),
          consuming_account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
              jsonSchemaExamples: ['2381982'],
            }),
          ),
          external_ref: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'Reference field, free to use for the API user.',
              jsonSchemaExamples: ['IX:Service:23042'],
            }),
          ),
          fqdn: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          managing_account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
              jsonSchemaExamples: ['238189294'],
            }),
          ),
          prefix_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(128),
            ).annotate({ description: 'The CIDR ip prefix length\n', jsonSchemaExamples: [23] }),
          ),
          valid_not_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          valid_not_before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The version of the internet protocol.\n',
              jsonSchemaExamples: [4],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
