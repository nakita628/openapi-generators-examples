import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTrustsResultSchema, DirectoryIdSchema, TrustIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeTrustsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeTrusts: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          DirectoryId: v.intersect([
            DirectoryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
              ),
            ),
          ]),
          TrustIds: v.intersect([
            TrustIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeTrustsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
