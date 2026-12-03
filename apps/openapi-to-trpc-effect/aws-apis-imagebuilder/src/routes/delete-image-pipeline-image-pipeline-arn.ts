import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImagePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImagePipelineImagePipelineArnRouter = t.router({
  deleteDeleteImagePipelineImagePipelineArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imagePipelineArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteImagePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
