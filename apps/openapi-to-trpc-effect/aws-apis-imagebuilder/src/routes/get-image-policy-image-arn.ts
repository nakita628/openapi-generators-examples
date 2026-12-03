import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetImagePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImagePolicyImageArnRouter = t.router({
  getGetImagePolicyImageArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetImagePolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
