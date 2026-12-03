import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpPoolResponseSchema, IpWarmupResponseSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      v.object({
        ip: v.optional(v.string()),
        exclude_whitelabels: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 10),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        subuser: v.optional(v.string()),
        sort_by_direction: v.optional(v.picklist(['desc', 'asc'])),
      }),
    )
    .output(
      v.array(
        v.object({
          assigned_at: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The date that the IP address was assigned to the user.'),
          ),
          ip: v.pipe(v.string(), v.description('An IP address.')),
          pools: v.pipe(
            v.array(v.string()),
            v.description('The IP pools that this IP has been added to.'),
          ),
          rdns: v.optional(
            v.pipe(v.string(), v.description('The reverse DNS record for this IP address.')),
          ),
          start_date: v.pipe(
            v.nullable(v.number()),
            v.description('The date that the IP address was entered into warmup.'),
          ),
          subusers: v.pipe(
            v.array(v.string()),
            v.description('The subusers that are able to send email from this IP.'),
          ),
          warmup: v.pipe(
            v.boolean(),
            v.description('Indicates if this IP address is currently warming up.'),
          ),
          whitelabeled: v.pipe(
            v.boolean(),
            v.description('Indicates if this IP address is associated with a reverse DNS record.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(
      v.pipe(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount of IPs to add to the account.'),
          ),
          subusers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Array of usernames to be assigned a send IP.'),
            ),
          ),
          warmup: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether or not to warmup the IPs being added.'),
          ),
        }),
        v.metadata({
          examples: [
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
      v.object({
        ips: v.pipe(
          v.array(
            v.object({
              ip: v.pipe(v.string(), v.description('IP added to account.')),
              subusers: v.pipe(
                v.array(v.string()),
                v.description('Array of usernames assigned a send IP.'),
              ),
            }),
          ),
          v.description('List of IP objects.'),
        ),
        remaining_ips: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of IPs that can still be added to the user.'),
        ),
        warmup: v.pipe(v.boolean(), v.description('Whether or not the IPs are being warmed up.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsAssigned: t.procedure
    .output(
      v.array(
        v.object({
          ip: v.pipe(v.string(), v.description('The IP address.')),
          pools: v.pipe(
            v.array(v.string()),
            v.description('The IP pools that this IP address has been added to.'),
          ),
          start_date: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The start date that this IP address was entered into warmup.'),
          ),
          warmup: v.pipe(
            v.boolean(),
            v.description('Indicates if this IP address is currently warming up.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPools: t.procedure.output(v.array(IpPoolResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIpsPools: t.procedure
    .input(
      v.pipe(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('The name of your new IP pool.'),
          ),
        }),
        v.metadata({ examples: [{ name: 'marketing' }] }),
      ),
    )
    .output(IpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPoolsPoolName: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(
      v.partial(
        v.object({
          ips: v.pipe(
            v.array(v.string()),
            v.description('The IP addresses that belong to this pool.'),
          ),
          pool_name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('The name of the IP pool.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsPoolsPoolName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('The new name for your IP pool.'),
          ),
        ),
      }),
    )
    .output(IpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolName: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPoolsPoolNameIps: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        ip: v.optional(
          v.pipe(
            v.string(),
            v.description('The IP address that you want to add to the named pool.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        ip: v.pipe(v.string(), v.description('The IP address.')),
        pools: v.pipe(
          v.array(v.string()),
          v.description('The IP pools that this IP address has been added to.'),
        ),
        start_date: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'A Unix timestamp indicating when the warmup process began for the added IP address.',
          ),
        ),
        warmup: v.pipe(v.boolean(), v.description('Indicates if the IP address is in warmup.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolNameIpsIp: t.procedure
    .input(v.object({ pool_name: v.string(), ip: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsRemaining: t.procedure
    .output(
      v.object({
        results: v.array(
          v.object({
            period: v.pipe(
              v.string(),
              v.description('The length of time until user can add more IPs.'),
            ),
            price_per_ip: v.pipe(v.number(), v.description('The current cost to add an IP.')),
            remaining: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of IPs that can still be added to the user.'),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmup: t.procedure.output(IpWarmupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIpsWarmup: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            ip: v.pipe(
              v.string(),
              v.description('The IP address that you want to begin warming up.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ ip: '0.0.0.0' }] }),
      ),
    )
    .output(IpWarmupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmupIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(IpWarmupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsWarmupIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIpAddress: t.procedure
    .input(v.object({ ip_address: v.string() }))
    .output(
      v.object({
        ip: v.pipe(v.string(), v.description('The IP address.')),
        pools: v.pipe(
          v.array(v.string()),
          v.description('The list of IP pools that this IP address belongs to.'),
        ),
        rdns: v.pipe(v.string(), v.description('The reverse DNS record for this IP address.')),
        start_date: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The date that the IP address was entered into warmup.'),
        ),
        subusers: v.pipe(
          v.array(v.string()),
          v.description('The subusers that can send email using this IP address.'),
        ),
        warmup: v.pipe(
          v.boolean(),
          v.description('Indicates if this IP address is currently warming up.'),
        ),
        whitelabeled: v.pipe(
          v.boolean(),
          v.description('Indicates if this IP address is associated with a reverse DNS record.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
