import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpAddressRequestSchema, IpAddressSchema, IpAddressUpdateSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        network_service: z.string().exactOptional(),
        network_service_config: z.string().exactOptional(),
        network_feature: z.string().exactOptional(),
        network_feature_config: z.string().exactOptional(),
        version: z.int().exactOptional(),
        fqdn: z.string().exactOptional(),
        prefix_length: z.int().exactOptional(),
        valid_not_before: z.string().exactOptional(),
        valid_not_after: z.string().exactOptional(),
      }),
    )
    .output(z.array(IpAddressSchema))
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
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(IpAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }), body: IpAddressUpdateSchema }))
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        address: z
          .string()
          .meta({
            description:
              'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
            examples: ['23.142.52.0'],
          })
          .exactOptional(),
        consuming_account: z
          .string()
          .meta({
            description:
              'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
            examples: ['2381982'],
          })
          .exactOptional(),
        external_ref: z
          .string()
          .max(128)
          .nullable()
          .meta({
            description: 'Reference field, free to use for the API user.',
            examples: ['IX:Service:23042'],
          })
          .exactOptional(),
        fqdn: z.string().max(100).nullable().exactOptional(),
        managing_account: z
          .string()
          .meta({
            description:
              'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
            examples: ['238189294'],
          })
          .exactOptional(),
        prefix_length: z
          .int32()
          .min(0)
          .max(128)
          .meta({ description: 'The CIDR ip prefix length\n', examples: [23] })
          .exactOptional(),
        valid_not_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        valid_not_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        version: z
          .int()
          .meta({ description: 'The version of the internet protocol.\n', examples: [4] })
          .exactOptional(),
      }),
    )
    .output(IpAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
