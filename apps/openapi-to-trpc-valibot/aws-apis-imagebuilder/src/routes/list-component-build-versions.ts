import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListComponentBuildVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentBuildVersionsRouter = t.router({
  postListComponentBuildVersions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        componentVersionArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The component version Amazon Resource Name (ARN) whose versions you want to list.',
          ),
        ),
      }),
    )
    .output(ListComponentBuildVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
