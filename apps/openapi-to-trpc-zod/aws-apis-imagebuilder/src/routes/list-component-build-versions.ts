import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListComponentBuildVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentBuildVersionsRouter = t.router({
  postListComponentBuildVersions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        componentVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .meta({
            description:
              'The component version Amazon Resource Name (ARN) whose versions you want to list.',
          }),
      }),
    )
    .output(ListComponentBuildVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
