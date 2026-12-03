import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseTrackListResponseSchema } from '../components'

const t = initTRPC.create()

export const caseTracksRouter = t.router({
  getCaseTracks: t.procedure
    .input(
      z.object({
        lastFetchDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
          .exactOptional(),
        lastFetchDateWithUpdates: z.iso
          .datetime({ offset: true })
          .length(25)
          .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
          .exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(CaseTrackListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
