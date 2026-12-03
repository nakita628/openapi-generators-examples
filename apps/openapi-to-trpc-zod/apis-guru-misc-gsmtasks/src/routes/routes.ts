import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LocationSchema, PaginatedRouteListSchema, RouteSchema } from '../components'

const t = initTRPC.create()

export const routesRouter = t.router({
  getRoutes: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        code: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRouteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutes: t.procedure
    .input(RouteSchema)
    .output(RouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RouteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoutesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        account: z.url(),
        assignee: z.url().exactOptional(),
        code: z.string().max(100),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        description: z.string().exactOptional(),
        end_location: LocationSchema.nullable().exactOptional(),
        end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        start_location: LocationSchema.nullable().exactOptional(),
        start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(RouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoutesId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoutesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        account: z.url().exactOptional(),
        assignee: z.url().exactOptional(),
        code: z.string().max(100).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        description: z.string().exactOptional(),
        end_location: LocationSchema.nullable().exactOptional(),
        end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        start_location: LocationSchema.nullable().exactOptional(),
        start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
