import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PoolCollectionSchema, PoolSchema } from '../components'

const t = initTRPC.create()

export const poolsRouter = t.router({
  getPools: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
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
    .input(z.object({ pool_name: z.string() }))
    .output(PoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoolsPoolName: t.procedure.input(z.object({ pool_name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoolsPoolName: t.procedure
    .input(
      z.object({
        pool_name: z.string(),
        update_mask: z.array(z.string()).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'The description of the pool.\n\n*New in version 2.3.0*\n' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of pool.' }).exactOptional(),
        occupied_slots: z
          .int()
          .meta({
            description: 'The number of slots used by running/queued tasks at the moment.',
            readOnly: true,
          })
          .exactOptional(),
        open_slots: z
          .int()
          .meta({ description: 'The number of free slots at the moment.', readOnly: true })
          .exactOptional(),
        queued_slots: z
          .int()
          .meta({
            description: 'The number of slots used by queued tasks at the moment.',
            readOnly: true,
          })
          .exactOptional(),
        slots: z
          .int()
          .meta({
            description:
              'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
          })
          .exactOptional(),
        used_slots: z
          .int()
          .meta({
            description: 'The number of slots used by running tasks at the moment.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(PoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
