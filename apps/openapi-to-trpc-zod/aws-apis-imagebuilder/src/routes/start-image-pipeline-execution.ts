import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StartImagePipelineExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const StartImagePipelineExecutionRouter = t.router({
  putStartImagePipelineExecution: t.procedure
    .input(
      z.object({
        imagePipelineArn: z
          .string()
          .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
          }),
        clientToken: z
          .string()
          .min(1)
          .max(36)
          .meta({ description: 'The idempotency token used to make this request idempotent.' }),
      }),
    )
    .output(StartImagePipelineExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
