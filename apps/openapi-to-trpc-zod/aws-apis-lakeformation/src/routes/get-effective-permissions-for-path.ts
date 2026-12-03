import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEffectivePermissionsForPathResponseSchema } from '../components'

const t = initTRPC.create()

export const GetEffectivePermissionsForPathRouter = t.router({
  postGetEffectivePermissionsForPath: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          })
          .exactOptional(),
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
          }),
      }),
    )
    .output(GetEffectivePermissionsForPathResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
