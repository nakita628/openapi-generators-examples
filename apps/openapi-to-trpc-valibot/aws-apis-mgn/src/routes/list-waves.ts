import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, ListWavesResponseSchema, WaveIDsFilterSchema } from '../components'

const t = initTRPC.create()

export const ListWavesRouter = t.router({
  postListWaves: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.partial(
              v.object({
                isArchived: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Filter waves list by archival status.')),
                ]),
                waveIDs: v.intersect([
                  WaveIDsFilterSchema,
                  v.pipe(v.any(), v.description('Filter waves list by wave ID.')),
                ]),
              }),
            ),
            v.description('Waves list filters.'),
          ),
        }),
      ),
    )
    .output(ListWavesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
