import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListComponentsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentsRouter = t.router({
  postListComponents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        owner: z
          .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
          .meta({
            description:
              'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
          })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          })
          .exactOptional(),
        byName: z
          .boolean()
          .meta({ description: 'Returns the list of components for the specified name.' })
          .exactOptional(),
      }),
    )
    .output(ListComponentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
