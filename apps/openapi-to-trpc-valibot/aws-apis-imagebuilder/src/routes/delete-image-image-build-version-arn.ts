import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteImageImageBuildVersionArnRouter = t.router({
  deleteDeleteImageImageBuildVersionArn: t.procedure
    .input(
      v.object({
        imageBuildVersionArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
      }),
    )
    .output(DeleteImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
