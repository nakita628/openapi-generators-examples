import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchThingsResponseSchema, UrnSchema, VersionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchThingsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchThings: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        entityId: v.intersect([
          UrnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
            ),
          ),
        ]),
        namespaceVersion: v.optional(
          v.intersect([
            VersionSchema,
            v.pipe(
              v.any(),
              v.description(
                "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(SearchThingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
