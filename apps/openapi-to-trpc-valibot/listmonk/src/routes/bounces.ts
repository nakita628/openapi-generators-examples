import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BounceSchema } from '../components'

const t = initTRPC.create()

export const bouncesRouter = t.router({
  getBounces: t.procedure
    .input(
      v.partial(
        v.object({
          campaign_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
          source: v.string(),
          order_by: v.picklist(['email', 'campaign_name', 'source', 'created_at']),
          order: v.picklist(['asc', 'desc']),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              results: v.array(BounceSchema),
              query: v.string(),
              total: v.pipe(v.number(), v.integer()),
              per_page: v.pipe(v.number(), v.integer()),
              page: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBounces: t.procedure
    .input(v.partial(v.object({ all: v.boolean(), id: v.string() })))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBouncesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: BounceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBouncesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
