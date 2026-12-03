import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListImageRecipesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageRecipesRouter = t.router({
  postListImageRecipes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          owner: v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
            ),
          ),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
            ),
          ),
        }),
      ),
    )
    .output(ListImageRecipesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
