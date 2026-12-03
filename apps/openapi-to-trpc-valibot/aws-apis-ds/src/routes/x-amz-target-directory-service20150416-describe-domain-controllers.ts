import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeDomainControllersResultSchema,
  DirectoryIdSchema,
  DomainControllerIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeDomainControllersRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeDomainControllers: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifier of the directory for which to retrieve the domain controller information.',
            ),
          ),
        ]),
        DomainControllerIds: v.optional(
          v.intersect([
            DomainControllerIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of identifiers for the domain controllers whose information will be provided.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeDomainControllersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
