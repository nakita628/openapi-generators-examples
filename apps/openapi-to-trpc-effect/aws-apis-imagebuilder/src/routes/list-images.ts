import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListImagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagesRouter = t.router({
  postListImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(
            Schema.Literals(['Self', 'Shared', 'Amazon', 'ThirdParty']).annotate({
              description:
                'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
              }),
          ),
          byName: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Requests a list of images with a specific recipe name.',
            }),
          ),
          includeDeprecated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Includes deprecated images in the response list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
