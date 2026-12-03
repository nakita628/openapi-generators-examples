import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImagePipelineImagePipelineArnRouter = t.router({
  deleteDeleteImagePipelineImagePipelineArn: t.procedure
    .input(
      v.object({
        imagePipelineArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(DeleteImagePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
