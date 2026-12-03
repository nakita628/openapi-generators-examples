import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinksSchema, NetworkSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworks: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        q: z.string().exactOptional(),
        ad_rep_account_id: z.uuid().exactOptional(),
        ad_deal_status: z
          .array(z.enum(['active', 'inactive', 'pending_active', 'pending_inactive']))
          .exactOptional(),
        sort: z.array(z.enum(['created_at', 'name', 'updated_at'])).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NetworkSchema).exactOptional(),
        links: LinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: NetworkSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
