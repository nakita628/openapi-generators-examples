import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImagePipelineImagePipelineArnRouter = t.router({
  getGetImagePipelineImagePipelineArn: t.procedure
    .input(
      z.object({
        imagePipelineArn: z
          .string()
          .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
      }),
    )
    .output(GetImagePipelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
