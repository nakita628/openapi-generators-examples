import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListImageRecipesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageRecipesRouter = t.router({
  postListImageRecipes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(
            Schema.Literals(['Self', 'Shared', 'Amazon', 'ThirdParty']).annotate({
              description:
                'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImageRecipesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
