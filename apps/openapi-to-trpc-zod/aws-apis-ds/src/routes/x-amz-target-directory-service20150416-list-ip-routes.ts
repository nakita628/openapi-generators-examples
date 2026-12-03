import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListIpRoutesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListIpRoutesRouter = t.router({
  postXAmzTargetDirectoryService20150416ListIpRoutes: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
            }),
        ),
      }),
    )
    .output(ListIpRoutesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
