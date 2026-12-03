import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StartImagePipelineExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const StartImagePipelineExecutionRouter = t.router({
  putStartImagePipelineExecution: t.procedure
    .input(
      v.object({
        imagePipelineArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token used to make this request idempotent.'),
        ),
      }),
    )
    .output(StartImagePipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
