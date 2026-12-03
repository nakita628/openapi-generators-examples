import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListComponentsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentsRouter = t.router({
  postListComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(
            Schema.Literals(['Self', 'Shared', 'Amazon', 'ThirdParty']).annotate({
              description:
                'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
              }),
          ),
          byName: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Returns the list of components for the specified name.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListComponentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
