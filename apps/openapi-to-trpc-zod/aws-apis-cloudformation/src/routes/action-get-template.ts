import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetTemplateRouter = t.router({
  getActionGetTemplate: t.procedure
    .input(
      z.object({
        StackName: z.string().exactOptional(),
        ChangeSetName: z
          .string()
          .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .min(1)
          .max(1600)
          .exactOptional(),
        TemplateStage: z.enum(['Original', 'Processed']).exactOptional(),
        Action: z.literal('GetTemplate'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTemplate: t.procedure
    .input(z.object({ Action: z.literal('GetTemplate'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
