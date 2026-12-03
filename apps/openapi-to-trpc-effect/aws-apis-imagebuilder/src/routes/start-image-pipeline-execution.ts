import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartImagePipelineExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const StartImagePipelineExecutionRouter = t.router({
  putStartImagePipelineExecution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imagePipelineArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
            ),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
          }),
          clientToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({
            description: 'The idempotency token used to make this request idempotent.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartImagePipelineExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
