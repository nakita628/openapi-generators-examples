import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpAddressEntitySchema, PublicIpAddressEntitySchema } from '../components'

const t = initTRPC.create()

export const ipAddressesRouter = t.router({
  getIpAddresses: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(IpAddressEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpAddressesExavaultReserved: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(PublicIpAddressEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpAddressesReserved: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(PublicIpAddressEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
