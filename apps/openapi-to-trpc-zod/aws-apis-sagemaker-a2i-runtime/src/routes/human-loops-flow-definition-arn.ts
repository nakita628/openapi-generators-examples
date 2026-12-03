import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListHumanLoopsResponseSchema } from '../components'

const t = initTRPC.create()

export const humanLoopsFlowDefinitionArnRouter = t.router({
  getHumanLoopsFlowDefinitionArn: t.procedure
    .input(
      z.object({
        CreationTimeAfter: z.iso.datetime({ offset: true }).exactOptional(),
        CreationTimeBefore: z.iso.datetime({ offset: true }).exactOptional(),
        FlowDefinitionArn: z
          .string()
          .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
          .max(1024),
        SortOrder: z.enum(['Ascending', 'Descending']).exactOptional(),
        NextToken: z.string().regex(/.*/).max(8192).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListHumanLoopsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
