import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamScopeRouter = t.router({
  getActionCreateIpamScope: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamId: z.string(),
        Description: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateIpamScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpamScope: t.procedure
    .input(z.object({ Action: z.literal('CreateIpamScope'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
