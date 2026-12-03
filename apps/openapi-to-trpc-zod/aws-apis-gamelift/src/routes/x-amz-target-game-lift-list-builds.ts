import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BuildStatusSchema, ListBuildsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListBuildsRouter = t.router({
  postXAmzTargetGameLiftListBuilds: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            BuildStatusSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Build status to filter results by. To retrieve all builds, leave this parameter empty.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBuildsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
