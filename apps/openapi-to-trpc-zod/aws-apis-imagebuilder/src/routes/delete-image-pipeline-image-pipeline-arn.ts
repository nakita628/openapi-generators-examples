import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImagePipelineImagePipelineArnRouter = t.router({
  deleteDeleteImagePipelineImagePipelineArn: t.procedure
    .input(
      z.object({
        imagePipelineArn: z
          .string()
          .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
      }),
    )
    .output(DeleteImagePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
