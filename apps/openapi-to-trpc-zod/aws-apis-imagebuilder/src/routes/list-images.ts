import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListImagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagesRouter = t.router({
  postListImages: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        owner: z
          .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
          .meta({
            description:
              'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
          })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          })
          .exactOptional(),
        byName: z
          .boolean()
          .meta({ description: 'Requests a list of images with a specific recipe name.' })
          .exactOptional(),
        includeDeprecated: z
          .boolean()
          .meta({ description: 'Includes deprecated images in the response list.' })
          .exactOptional(),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
