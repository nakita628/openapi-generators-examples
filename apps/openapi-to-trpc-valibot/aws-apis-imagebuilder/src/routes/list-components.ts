import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListComponentsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentsRouter = t.router({
  postListComponents: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          owner: v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
            ),
          ),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
            ),
          ),
          byName: v.pipe(
            v.boolean(),
            v.description('Returns the list of components for the specified name.'),
          ),
        }),
      ),
    )
    .output(ListComponentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
