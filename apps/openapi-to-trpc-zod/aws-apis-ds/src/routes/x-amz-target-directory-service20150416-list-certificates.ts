import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListCertificatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListCertificatesRouter = t.router({
  postXAmzTargetDirectoryService20150416ListCertificates: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: 'The identifier of the directory.' }),
        ),
      }),
    )
    .output(ListCertificatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
