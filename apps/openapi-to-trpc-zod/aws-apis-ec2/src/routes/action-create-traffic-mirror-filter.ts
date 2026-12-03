import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorFilterRouter = t.router({
  getActionCreateTrafficMirrorFilter: t.procedure
    .input(
      z.object({
        Description: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateTrafficMirrorFilter'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorFilter: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTrafficMirrorFilter'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
