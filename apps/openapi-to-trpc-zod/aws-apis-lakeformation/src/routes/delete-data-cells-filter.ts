import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteDataCellsFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteDataCellsFilterRouter = t.router({
  postDeleteDataCellsFilter: t.procedure
    .input(
      z.object({
        TableCatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the catalog to which the table belongs.' })
          .exactOptional(),
        DatabaseName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'A database in the Glue Data Catalog.' })
          .exactOptional(),
        TableName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'A table in the database.' })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name given by the user to the data filter cell.' })
          .exactOptional(),
      }),
    )
    .output(DeleteDataCellsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
