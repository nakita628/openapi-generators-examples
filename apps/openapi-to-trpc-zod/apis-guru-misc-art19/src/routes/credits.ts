import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreditSchema, LinksSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const creditsRouter = t.router({
  getCredits: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'page[number]': z.int().min(1).exactOptional(),
        'page[size]': z.int().min(1).max(100).exactOptional(),
        creditable_id: z.uuid().exactOptional(),
        creditable_type: z.enum(['Series', 'Season', 'Episode']).exactOptional(),
        sort: z.array(z.enum(['created_at', 'position', 'updated_at'])).exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(CreditSchema).exactOptional(), links: LinksSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({ data: CreditSchema.exactOptional(), links: ResourceLinkSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
