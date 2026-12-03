import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListImageBuildVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageBuildVersionsRouter = t.router({
  postListImageBuildVersions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        imageVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the image whose build versions you want to retrieve.',
          }),
        filters: z
          .array(FilterSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(ListImageBuildVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
