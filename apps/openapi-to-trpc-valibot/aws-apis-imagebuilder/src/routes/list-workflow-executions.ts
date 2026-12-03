import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWorkflowExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowExecutionsRouter = t.router({
  postListWorkflowExecutions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        imageBuildVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'List all workflow runtime instances for the specified image build version resource ARN.',
          ),
        ),
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
