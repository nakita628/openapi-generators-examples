import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MaintenanceWindowSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const maintenanceWindowsRouter = t.router({
  getMaintenanceWindows: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'service_ids[]': z.array(z.string()).exactOptional(),
        'include[]': z.enum(['teams', 'services', 'users']).exactOptional(),
        filter: z.enum(['past', 'future', 'ongoing', 'open', 'all']).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ maintenance_windows: z.array(MaintenanceWindowSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenanceWindows: t.procedure
    .input(z.object({ maintenance_window: MaintenanceWindowSchema }))
    .output(z.object({ maintenance_window: MaintenanceWindowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaintenanceWindowsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z.enum(['teams', 'services', 'users']).exactOptional(),
      }),
    )
    .output(z.object({ maintenance_window: MaintenanceWindowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceWindowsId: t.procedure
    .input(z.object({ id: z.string(), maintenance_window: MaintenanceWindowSchema }))
    .output(z.object({ maintenance_window: MaintenanceWindowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceWindowsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
