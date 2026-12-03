import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImportIDsFilterSchema, ListImportsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportsRouter = t.router({
  postListImports: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            importIDs: z
              .intersection(
                ImportIDsFilterSchema,
                z.any().meta({ description: 'List imports request filters import IDs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'List imports request filters.' })
          .exactOptional(),
      }),
    )
    .output(ListImportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
