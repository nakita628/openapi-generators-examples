import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PermissionEntitySchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissions: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          path: v.string(),
          group_id: v.string(),
          user_id: v.string(),
          include_groups: v.boolean(),
        }),
      ),
    )
    .output(v.array(PermissionEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissions: t.procedure.output(PermissionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePermissionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
