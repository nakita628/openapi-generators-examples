import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileOperationSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const fileOperationsListRouter = t.router({
  postFileOperationsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.object({
          type: v.pipe(
            v.picklist(['export', 'import']),
            v.description('The type of fileOperation'),
            v.metadata({ examples: ['export'] }),
          ),
        }),
      ]),
    )
    .output(
      v.partial(v.object({ data: v.array(FileOperationSchema), pagination: PaginationSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
