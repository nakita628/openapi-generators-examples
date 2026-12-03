import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StackInstanceFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstancesRouter = t.router({
  getActionListStackInstances: t.procedure
    .input(
      z.object({
        StackSetName: z.string(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        Filters: z.array(StackInstanceFilterSchema).max(3).exactOptional(),
        StackInstanceAccount: z
          .string()
          .regex(/^[0-9]{12}$/)
          .exactOptional(),
        StackInstanceRegion: z
          .string()
          .regex(/^[a-zA-Z0-9-]{1,128}$/)
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('ListStackInstances'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstances: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListStackInstances'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
