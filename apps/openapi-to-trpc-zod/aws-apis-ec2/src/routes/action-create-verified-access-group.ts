import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessGroupRouter = t.router({
  getActionCreateVerifiedAccessGroup: t.procedure
    .input(
      z.object({
        VerifiedAccessInstanceId: z.string(),
        Description: z.string().exactOptional(),
        PolicyDocument: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateVerifiedAccessGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateVerifiedAccessGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
