import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DirectoryIdSchema, ListIpRoutesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListIpRoutesRouter = t.router({
  postXAmzTargetDirectoryService20150416ListIpRoutes: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
            ),
          ),
        ]),
      }),
    )
    .output(ListIpRoutesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
