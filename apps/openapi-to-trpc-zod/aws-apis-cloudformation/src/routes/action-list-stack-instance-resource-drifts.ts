import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StackResourceDriftStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstanceResourceDriftsRouter = t.router({
  getActionListStackInstanceResourceDrifts: t.procedure
    .input(
      z.object({
        StackSetName: z
          .string()
          .regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        StackInstanceResourceDriftStatuses: z
          .array(StackResourceDriftStatusSchema)
          .min(1)
          .max(4)
          .exactOptional(),
        StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
        StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
        OperationId: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('ListStackInstanceResourceDrifts'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstanceResourceDrifts: t.procedure
    .input(
      z.object({
        Action: z.literal('ListStackInstanceResourceDrifts'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
