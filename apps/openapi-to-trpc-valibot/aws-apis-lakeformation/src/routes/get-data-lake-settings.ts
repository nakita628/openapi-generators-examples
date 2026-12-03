import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDataLakeSettingsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataLakeSettingsRouter = t.router({
  postGetDataLakeSettings: t.procedure
    .input(
      v.partial(
        v.object({
          CatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        }),
      ),
    )
    .output(GetDataLakeSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
