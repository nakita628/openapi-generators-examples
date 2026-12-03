import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListImagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagesRouter = t.router({
  postListImages: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          owner: v.pipe(
            v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
            v.description(
              'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
            ),
          ),
          filters: v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
            v.description(
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
            ),
          ),
          byName: v.pipe(
            v.boolean(),
            v.description('Requests a list of images with a specific recipe name.'),
          ),
          includeDeprecated: v.pipe(
            v.boolean(),
            v.description('Includes deprecated images in the response list.'),
          ),
        }),
      ),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
