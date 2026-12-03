import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewDhcpConfigurationSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDhcpOptionsRouter = t.router({
  getActionCreateDhcpOptions: t.procedure
    .input(
      z.object({
        DhcpConfiguration: z.array(z.intersection(NewDhcpConfigurationSchema, z.any())),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateDhcpOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDhcpOptions: t.procedure
    .input(z.object({ Action: z.literal('CreateDhcpOptions'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
