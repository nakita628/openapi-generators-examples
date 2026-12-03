import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.partial(
              v.object({
                applicationIDs: v.intersect([
                  ApplicationIDsFilterSchema,
                  v.pipe(v.any(), v.description('Filter applications list by application ID.')),
                ]),
                isArchived: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Filter applications list by archival status.')),
                ]),
                waveIDs: v.intersect([
                  WaveIDsFilterSchema,
                  v.pipe(v.any(), v.description('Filter applications list by wave ID.')),
                ]),
              }),
            ),
            v.description('Applications list filters.'),
          ),
        }),
      ),
    )
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
