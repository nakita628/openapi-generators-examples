import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorkflowExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowExecutionsRouter = t.router({
  postListWorkflowExecutions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        imageBuildVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .meta({
            description:
              'List all workflow runtime instances for the specified image build version resource ARN.',
          }),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
