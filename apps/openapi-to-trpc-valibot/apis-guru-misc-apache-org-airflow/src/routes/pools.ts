import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PoolCollectionSchema, PoolSchema } from '../components'

const t = initTRPC.create()

export const poolsRouter = t.router({
  getPools: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
      }),
    )
    .output(PoolCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPools: t.procedure
    .input(PoolSchema)
    .output(PoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolName: t.procedure
    .input(v.object({ pool_name: v.string() }))
    .output(PoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoolsPoolName: t.procedure.input(v.object({ pool_name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoolsPoolName: t.procedure
    .input(
      v.object({
        pool_name: v.string(),
        update_mask: v.optional(v.array(v.string())),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the pool.\n\n*New in version 2.3.0*\n'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of pool.'))),
        occupied_slots: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of slots used by running/queued tasks at the moment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        open_slots: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of free slots at the moment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        queued_slots: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of slots used by queued tasks at the moment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        slots: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
            ),
          ),
        ),
        used_slots: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of slots used by running tasks at the moment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
