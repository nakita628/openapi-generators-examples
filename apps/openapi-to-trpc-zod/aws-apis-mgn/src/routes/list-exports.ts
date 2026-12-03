import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListExportsRequestFiltersExportIDsSchema, ListExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportsRouter = t.router({
  postListExports: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            exportIDs: z
              .intersection(
                ListExportsRequestFiltersExportIDsSchema,
                z.any().meta({ description: 'List exports request filters export ids.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'List exports request filters.' })
          .exactOptional(),
      }),
    )
    .output(ListExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
