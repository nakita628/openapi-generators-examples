import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteDataCellsFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteDataCellsFilterRouter = t.router({
  postDeleteDataCellsFilter: t.procedure
    .input(
      v.partial(
        v.object({
          TableCatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The ID of the catalog to which the table belongs.'),
          ),
          DatabaseName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('A database in the Glue Data Catalog.'),
          ),
          TableName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('A table in the database.'),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name given by the user to the data filter cell.'),
          ),
        }),
      ),
    )
    .output(DeleteDataCellsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
