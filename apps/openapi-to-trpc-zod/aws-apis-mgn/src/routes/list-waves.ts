import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema, ListWavesResponseSchema, WaveIDsFilterSchema } from '../components'

const t = initTRPC.create()

export const ListWavesRouter = t.router({
  postListWaves: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .object({
            isArchived: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Filter waves list by archival status.' }),
              )
              .exactOptional(),
            waveIDs: z
              .intersection(
                WaveIDsFilterSchema,
                z.any().meta({ description: 'Filter waves list by wave ID.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Waves list filters.' })
          .exactOptional(),
      }),
    )
    .output(ListWavesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
