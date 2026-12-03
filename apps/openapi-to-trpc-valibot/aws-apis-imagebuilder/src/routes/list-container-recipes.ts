import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListContainerRecipesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListContainerRecipesRouter = t.router({
  postListContainerRecipes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          owner: v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
            ),
          ),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
            ),
          ),
        }),
      ),
    )
    .output(ListContainerRecipesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
