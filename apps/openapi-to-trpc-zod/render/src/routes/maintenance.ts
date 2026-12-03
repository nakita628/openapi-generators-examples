import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  getMaintenance: t.procedure
    .input(
      z.object({
        resourceId: z
          .array(
            z
              .string()
              .meta({
                description:
                  'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
              }),
          )
          .exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
        state: z
          .array(
            z.enum([
              'scheduled',
              'in_progress',
              'user_fix_required',
              'cancelled',
              'succeeded',
              'failed',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaintenanceMaintenanceRunID: t.procedure
    .input(
      z.object({
        maintenanceRunID: z
          .string()
          .regex(/^mrn-[0-9a-z]{20}$/)
          .meta({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(
      z.object({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: z.string(),
        scheduledAt: z.iso.datetime({ offset: true }),
        pendingMaintenanceBy: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
          })
          .exactOptional(),
        state: z.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
        resourceId: z.lazy(() => Paths1maintenanceGetParameters0SchemaItems),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMaintenanceMaintenanceRunID: t.procedure
    .input(
      z.object({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenanceMaintenanceRunIDTrigger: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
