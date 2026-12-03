import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateIpRequestSchema, IpSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[connection_id]': z.string().exactOptional(),
        'filter[ip_address]': z
          .string()
          .meta({ examples: ['192.168.0.0'] })
          .exactOptional(),
        'filter[port]': z
          .int()
          .meta({ examples: [5060] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(IpSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(CreateIpRequestSchema)
    .output(z.object({ data: IpSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: IpSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: IpSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpsId: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        connection_id: z
          .string()
          .meta({ description: 'ID of the IP Connection to which this IP should be attached.' })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description: 'IP adddress represented by this resource.',
            examples: ['192.168.0.0'],
          }),
        port: z
          .int()
          .default(5060)
          .meta({ description: 'Port to use when connecting to this IP.', examples: [5060] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: IpSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
