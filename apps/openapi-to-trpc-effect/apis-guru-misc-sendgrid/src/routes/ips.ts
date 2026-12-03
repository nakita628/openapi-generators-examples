import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IpPoolResponseSchema, IpWarmupResponseSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(Schema.String),
          exclude_whitelabels: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          subuser: Schema.optionalKey(Schema.String),
          sort_by_direction: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            assigned_at: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The date that the IP address was assigned to the user.',
            }),
            ip: Schema.String.annotate({ description: 'An IP address.' }),
            pools: Schema.Array(Schema.String).annotate({
              description: 'The IP pools that this IP has been added to.',
            }),
            rdns: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The reverse DNS record for this IP address.',
              }),
            ),
            start_date: Schema.NullOr(Schema.Number).annotate({
              description: 'The date that the IP address was entered into warmup.',
            }),
            subusers: Schema.Array(Schema.String).annotate({
              description: 'The subusers that are able to send email from this IP.',
            }),
            warmup: Schema.Boolean.annotate({
              description: 'Indicates if this IP address is currently warming up.',
            }),
            whitelabeled: Schema.Boolean.annotate({
              description: 'Indicates if this IP address is associated with a reverse DNS record.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The amount of IPs to add to the account.',
          }),
          subusers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of usernames to be assigned a send IP.',
            }),
          ),
          warmup: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether or not to warmup the IPs being added.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ips: Schema.Array(
            Schema.Struct({
              ip: Schema.String.annotate({ description: 'IP added to account.' }),
              subusers: Schema.Array(Schema.String).annotate({
                description: 'Array of usernames assigned a send IP.',
              }),
            }),
          ).annotate({ description: 'List of IP objects.' }),
          remaining_ips: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of IPs that can still be added to the user.',
          }),
          warmup: Schema.Boolean.annotate({
            description: 'Whether or not the IPs are being warmed up.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsAssigned: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            ip: Schema.String.annotate({ description: 'The IP address.' }),
            pools: Schema.Array(Schema.String).annotate({
              description: 'The IP pools that this IP address has been added to.',
            }),
            start_date: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The start date that this IP address was entered into warmup.',
            }),
            warmup: Schema.Boolean.annotate({
              description: 'Indicates if this IP address is currently warming up.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPools: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IpPoolResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The name of your new IP pool.' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'marketing' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpPoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPoolsPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ips: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IP addresses that belong to this pool.',
            }),
          ),
          pool_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the IP pool.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsPoolsPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The new name for your IP pool.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpPoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPoolsPoolNameIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address that you want to add to the named pool.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String.annotate({ description: 'The IP address.' }),
          pools: Schema.Array(Schema.String).annotate({
            description: 'The IP pools that this IP address has been added to.',
          }),
          start_date: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A Unix timestamp indicating when the warmup process began for the added IP address.',
          }),
          warmup: Schema.Boolean.annotate({
            description: 'Indicates if the IP address is in warmup.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolNameIpsIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String, ip: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsRemaining: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              period: Schema.String.annotate({
                description: 'The length of time until user can add more IPs.',
              }),
              price_per_ip: Schema.Number.annotate({
                description: 'The current cost to add an IP.',
              }),
              remaining: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of IPs that can still be added to the user.',
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmup: t.procedure.output(Schema.toStandardSchemaV1(IpWarmupResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIpsWarmup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address that you want to begin warming up.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ ip: '0.0.0.0' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IpWarmupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmupIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(IpWarmupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsWarmupIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIpAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String.annotate({ description: 'The IP address.' }),
          pools: Schema.Array(Schema.String).annotate({
            description: 'The list of IP pools that this IP address belongs to.',
          }),
          rdns: Schema.String.annotate({
            description: 'The reverse DNS record for this IP address.',
          }),
          start_date: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'The date that the IP address was entered into warmup.',
          }),
          subusers: Schema.Array(Schema.String).annotate({
            description: 'The subusers that can send email using this IP address.',
          }),
          warmup: Schema.Boolean.annotate({
            description: 'Indicates if this IP address is currently warming up.',
          }),
          whitelabeled: Schema.Boolean.annotate({
            description: 'Indicates if this IP address is associated with a reverse DNS record.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
