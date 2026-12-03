import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeTrustsResultSchema, DirectoryIdSchema, TrustIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeTrustsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeTrusts: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
              }),
          )
          .exactOptional(),
        TrustIds: z
          .intersection(
            TrustIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTrustsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
