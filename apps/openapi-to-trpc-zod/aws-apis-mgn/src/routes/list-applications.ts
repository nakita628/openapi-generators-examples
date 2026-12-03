import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationIDsFilterSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  WaveIDsFilterSchema,
} from '../components'

const t = initTRPC.create()

export const ListApplicationsRouter = t.router({
  postListApplications: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            applicationIDs: z
              .intersection(
                ApplicationIDsFilterSchema,
                z.any().meta({ description: 'Filter applications list by application ID.' }),
              )
              .exactOptional(),
            isArchived: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Filter applications list by archival status.' }),
              )
              .exactOptional(),
            waveIDs: z
              .intersection(
                WaveIDsFilterSchema,
                z.any().meta({ description: 'Filter applications list by wave ID.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Applications list filters.' })
          .exactOptional(),
      }),
    )
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
