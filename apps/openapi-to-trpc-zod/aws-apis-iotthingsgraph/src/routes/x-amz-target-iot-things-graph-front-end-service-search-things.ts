import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchThingsResponseSchema, UrnSchema, VersionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchThingsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchThings: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entityId: z.intersection(
          UrnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
            }),
        ),
        namespaceVersion: z
          .intersection(
            VersionSchema,
            z
              .any()
              .meta({
                description:
                  "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchThingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
