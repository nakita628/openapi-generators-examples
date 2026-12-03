import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImagePipelineImagePipelineArnRouter = t.router({
  getGetImagePipelineImagePipelineArn: t.procedure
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
    .output(GetImagePipelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
