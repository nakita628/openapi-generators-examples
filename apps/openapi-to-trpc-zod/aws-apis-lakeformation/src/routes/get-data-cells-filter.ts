import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDataCellsFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataCellsFilterRouter = t.router({
  postGetDataCellsFilter: t.procedure
    .input(
      z.object({
        TableCatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the catalog to which the table belongs.' }),
        DatabaseName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'A database in the Glue Data Catalog.' }),
        TableName: z.string().min(1).max(255).meta({ description: 'A table in the database.' }),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name given by the user to the data filter cell.' }),
      }),
    )
    .output(GetDataCellsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
