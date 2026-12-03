import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MaintenanceWindowSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const maintenanceWindowsRouter = t.router({
  getMaintenanceWindows: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        'team_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'service_ids[]': v.optional(v.array(v.string())),
        'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
        filter: v.optional(v.picklist(['past', 'future', 'ongoing', 'open', 'all'])),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ maintenance_windows: v.array(MaintenanceWindowSchema) }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenanceWindows: t.procedure
    .input(v.object({ maintenance_window: MaintenanceWindowSchema }))
    .output(v.object({ maintenance_window: MaintenanceWindowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaintenanceWindowsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
      }),
    )
    .output(v.object({ maintenance_window: MaintenanceWindowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceWindowsId: t.procedure
    .input(v.object({ id: v.string(), maintenance_window: MaintenanceWindowSchema }))
    .output(v.object({ maintenance_window: MaintenanceWindowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceWindowsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
