import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeDomainControllersResultSchema,
  DirectoryIdSchema,
  DomainControllerIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeDomainControllersRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeDomainControllers: t.procedure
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
                'Identifier of the directory for which to retrieve the domain controller information.',
            }),
        ),
        DomainControllerIds: z
          .intersection(
            DomainControllerIdsSchema,
            z
              .any()
              .meta({
                description:
                  'A list of identifiers for the domain controllers whose information will be provided.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeDomainControllersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
