import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DirectoryIdSchema, ListCertificatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListCertificatesRouter = t.router({
  postXAmzTargetDirectoryService20150416ListCertificates: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(v.any(), v.description('The identifier of the directory.')),
        ]),
      }),
    )
    .output(ListCertificatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
