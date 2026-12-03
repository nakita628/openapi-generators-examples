import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BuildIdOrArnSchema, ListFleetsOutputSchema, ScriptIdOrArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListFleetsRouter = t.router({
  postXAmzTargetGameLiftListFleets: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BuildId: z
          .intersection(
            BuildIdOrArnSchema,
            z
              .any()
              .meta({
                description:
                  'A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.',
              }),
          )
          .exactOptional(),
        ScriptId: z
          .intersection(
            ScriptIdOrArnSchema,
            z
              .any()
              .meta({
                description:
                  'A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFleetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
