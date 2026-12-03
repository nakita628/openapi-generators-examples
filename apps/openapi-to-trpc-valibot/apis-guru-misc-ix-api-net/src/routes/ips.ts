import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpAddressRequestSchema, IpAddressSchema, IpAddressUpdateSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          network_service: v.string(),
          network_service_config: v.string(),
          network_feature: v.string(),
          network_feature_config: v.string(),
          version: v.pipe(v.number(), v.integer()),
          fqdn: v.string(),
          prefix_length: v.pipe(v.number(), v.integer()),
          valid_not_before: v.string(),
          valid_not_after: v.string(),
        }),
      ),
    )
    .output(v.array(IpAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(IpAddressRequestSchema)
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(IpAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')), body: IpAddressUpdateSchema }))
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
            ),
            v.metadata({ examples: ['23.142.52.0'] }),
          ),
        ),
        consuming_account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
            ),
            v.metadata({ examples: ['2381982'] }),
          ),
        ),
        external_ref: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(128))),
            v.description('Reference field, free to use for the API user.'),
            v.metadata({ examples: ['IX:Service:23042'] }),
          ),
        ),
        fqdn: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        managing_account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
            ),
            v.metadata({ examples: ['238189294'] }),
          ),
        ),
        prefix_length: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(128),
            ),
            v.description('The CIDR ip prefix length\n'),
            v.metadata({ examples: [23] }),
          ),
        ),
        valid_not_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        valid_not_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The version of the internet protocol.\n'),
            v.metadata({ examples: [4] }),
          ),
        ),
      }),
    )
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
