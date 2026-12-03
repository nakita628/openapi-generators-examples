import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SourceServerIDSchema,
  TagValueSchema,
  TerminateTargetInstancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const TerminateTargetInstancesRouter = t.router({
  postTerminateTargetInstances: t.procedure
    .input(
      z.object({
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Terminate Target instance by Source Server IDs.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Terminate Target instance by Tags.' })
          .exactOptional(),
      }),
    )
    .output(TerminateTargetInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
