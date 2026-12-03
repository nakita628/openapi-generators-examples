import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImageImageBuildVersionArnRouter = t.router({
  deleteDeleteImageImageBuildVersionArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageBuildVersionArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
