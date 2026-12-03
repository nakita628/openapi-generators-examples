import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResourceTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcetypesRouter = t.router({
  postListresourcetypes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          resourceRegionScope: v.pipe(
            v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
            v.description(
              '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
            ),
          ),
        }),
      ),
    )
    .output(ListResourceTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
