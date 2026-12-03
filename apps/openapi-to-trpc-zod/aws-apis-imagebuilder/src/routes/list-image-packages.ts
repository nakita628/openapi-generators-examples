import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListImagePackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagePackagesRouter = t.router({
  postListImagePackages: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        imageBuildVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .meta({
            description:
              'Filter results for the ListImagePackages request by the Image Build Version ARN',
          }),
      }),
    )
    .output(ListImagePackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
