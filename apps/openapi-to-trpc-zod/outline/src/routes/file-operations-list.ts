import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileOperationSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const fileOperationsListRouter = t.router({
  postFileOperationsList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          type: z
            .enum(['export', 'import'])
            .meta({ description: 'The type of fileOperation', examples: ['export'] }),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(FileOperationSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
