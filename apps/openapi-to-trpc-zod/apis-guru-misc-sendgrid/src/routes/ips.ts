import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpPoolResponseSchema, IpWarmupResponseSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      z.object({
        ip: z.string().exactOptional(),
        exclude_whitelabels: z.boolean().exactOptional(),
        limit: z.int().default(10).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        subuser: z.string().exactOptional(),
        sort_by_direction: z.enum(['desc', 'asc']).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          assigned_at: z
            .int()
            .nullable()
            .meta({ description: 'The date that the IP address was assigned to the user.' }),
          ip: z.string().meta({ description: 'An IP address.' }),
          pools: z
            .array(z.string())
            .meta({ description: 'The IP pools that this IP has been added to.' }),
          rdns: z
            .string()
            .meta({ description: 'The reverse DNS record for this IP address.' })
            .exactOptional(),
          start_date: z
            .number()
            .nullable()
            .meta({ description: 'The date that the IP address was entered into warmup.' }),
          subusers: z
            .array(z.string())
            .meta({ description: 'The subusers that are able to send email from this IP.' }),
          warmup: z
            .boolean()
            .meta({ description: 'Indicates if this IP address is currently warming up.' }),
          whitelabeled: z
            .boolean()
            .meta({
              description: 'Indicates if this IP address is associated with a reverse DNS record.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(
      z
        .object({
          count: z.int().meta({ description: 'The amount of IPs to add to the account.' }),
          subusers: z
            .array(z.string())
            .meta({ description: 'Array of usernames to be assigned a send IP.' })
            .exactOptional(),
          warmup: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether or not to warmup the IPs being added.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        }),
    )
    .output(
      z.object({
        ips: z
          .array(
            z.object({
              ip: z.string().meta({ description: 'IP added to account.' }),
              subusers: z
                .array(z.string())
                .meta({ description: 'Array of usernames assigned a send IP.' }),
            }),
          )
          .meta({ description: 'List of IP objects.' }),
        remaining_ips: z
          .int()
          .meta({ description: 'The number of IPs that can still be added to the user.' }),
        warmup: z.boolean().meta({ description: 'Whether or not the IPs are being warmed up.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsAssigned: t.procedure
    .output(
      z.array(
        z.object({
          ip: z.string().meta({ description: 'The IP address.' }),
          pools: z
            .array(z.string())
            .meta({ description: 'The IP pools that this IP address has been added to.' }),
          start_date: z
            .int()
            .meta({ description: 'The start date that this IP address was entered into warmup.' }),
          warmup: z
            .boolean()
            .meta({ description: 'Indicates if this IP address is currently warming up.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPools: t.procedure.output(z.array(IpPoolResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIpsPools: t.procedure
    .input(
      z
        .object({ name: z.string().max(64).meta({ description: 'The name of your new IP pool.' }) })
        .meta({ examples: [{ name: 'marketing' }] }),
    )
    .output(IpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPoolsPoolName: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(
      z.object({
        ips: z
          .array(z.string())
          .meta({ description: 'The IP addresses that belong to this pool.' })
          .exactOptional(),
        pool_name: z
          .string()
          .max(64)
          .meta({ description: 'The name of the IP pool.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsPoolsPoolName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        name: z
          .string()
          .max(64)
          .meta({ description: 'The new name for your IP pool.' })
          .exactOptional(),
      }),
    )
    .output(IpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolName: t.procedure
    .input(z.object({ pool_name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPoolsPoolNameIps: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        ip: z
          .string()
          .meta({ description: 'The IP address that you want to add to the named pool.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ip: z.string().meta({ description: 'The IP address.' }),
        pools: z
          .array(z.string())
          .meta({ description: 'The IP pools that this IP address has been added to.' }),
        start_date: z
          .int()
          .meta({
            description:
              'A Unix timestamp indicating when the warmup process began for the added IP address.',
          }),
        warmup: z.boolean().meta({ description: 'Indicates if the IP address is in warmup.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolNameIpsIp: t.procedure
    .input(z.object({ pool_name: z.string(), ip: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsRemaining: t.procedure
    .output(
      z.object({
        results: z.array(
          z.object({
            period: z
              .string()
              .meta({ description: 'The length of time until user can add more IPs.' }),
            price_per_ip: z.number().meta({ description: 'The current cost to add an IP.' }),
            remaining: z
              .int()
              .meta({ description: 'The number of IPs that can still be added to the user.' }),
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
      z
        .object({
          ip: z
            .string()
            .meta({ description: 'The IP address that you want to begin warming up.' })
            .exactOptional(),
        })
        .meta({ examples: [{ ip: '0.0.0.0' }] }),
    )
    .output(IpWarmupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmupIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(IpWarmupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsWarmupIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIpAddress: t.procedure
    .input(z.object({ ip_address: z.string() }))
    .output(
      z.object({
        ip: z.string().meta({ description: 'The IP address.' }),
        pools: z
          .array(z.string())
          .meta({ description: 'The list of IP pools that this IP address belongs to.' }),
        rdns: z.string().meta({ description: 'The reverse DNS record for this IP address.' }),
        start_date: z
          .int()
          .nullable()
          .meta({ description: 'The date that the IP address was entered into warmup.' }),
        subusers: z
          .array(z.string())
          .meta({ description: 'The subusers that can send email using this IP address.' }),
        warmup: z
          .boolean()
          .meta({ description: 'Indicates if this IP address is currently warming up.' }),
        whitelabeled: z
          .boolean()
          .meta({
            description: 'Indicates if this IP address is associated with a reverse DNS record.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
