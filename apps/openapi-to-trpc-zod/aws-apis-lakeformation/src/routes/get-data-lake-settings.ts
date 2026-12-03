import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDataLakeSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataLakeSettingsRouter = t.router({
  postGetDataLakeSettings: t.procedure
    .input(
      z.object({
        CatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          })
          .exactOptional(),
      }),
    )
    .output(GetDataLakeSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
