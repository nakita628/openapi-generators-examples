import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetImagePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImagePolicyImageArnRouter = t.router({
  getGetImagePolicyImageArn: t.procedure
    .input(
      v.object({
        imageArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetImagePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
