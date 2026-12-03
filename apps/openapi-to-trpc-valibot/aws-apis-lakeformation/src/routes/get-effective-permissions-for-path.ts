import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetEffectivePermissionsForPathResponseSchema } from '../components'

const t = initTRPC.create()

export const GetEffectivePermissionsForPathRouter = t.router({
  postGetEffectivePermissionsForPath: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
          ),
        ),
      }),
    )
    .output(GetEffectivePermissionsForPathResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
