import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWorkflowExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowExecutionsRouter = t.router({
  postListWorkflowExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          imageBuildVersionArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ).annotate({
            description:
              'List all workflow runtime instances for the specified image build version resource ARN.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowExecutionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
