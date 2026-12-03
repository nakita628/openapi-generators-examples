import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResourceTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcetypesRouter = t.router({
  postListresourcetypes: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceRegionScope: z
          .enum(['ALL', 'REGIONAL', 'GLOBAL'])
          .meta({
            description:
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListResourceTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
