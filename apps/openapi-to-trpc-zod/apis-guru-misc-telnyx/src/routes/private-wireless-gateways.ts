import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, PrivateWirelessGatewaySchema } from '../components'

const t = initTRPC.create()

export const privateWirelessGatewaysRouter = t.router({
  getPrivateWirelessGateways: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[ip_range]': z.string().exactOptional(),
        'filter[region_code]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[updated_at]': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PrivateWirelessGatewaySchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivateWirelessGateways: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description: 'The private wireless gateway name.',
            examples: ['My private wireless gateway'],
          }),
        network_id: z
          .uuid()
          .meta({
            description: 'The identification of the related network resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
      }),
    )
    .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateWirelessGatewaysId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateWirelessGatewaysId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
