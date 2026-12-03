import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LocationSchema,
  NullEnumSchema,
  ObjectiveEnumSchema,
  RouteOptimizationSerializerV2StateEnumSchema,
} from '../components'

export const getRouteOptimizations = os
  .route({ method: 'GET', path: '/route_optimizations/', tags: ['route_optimizations'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      assignees__id__in: z.string().exactOptional(),
      commited_at__date: z.iso.date().exactOptional(),
      commited_at__date_or_isnull: z.iso.date().exactOptional(),
      commited_at__gt: z.string().exactOptional(),
      commited_at__gt_or_isnull: z.string().exactOptional(),
      commited_at__gte: z.string().exactOptional(),
      commited_at__gte_or_isnull: z.string().exactOptional(),
      commited_at__lt: z.string().exactOptional(),
      commited_at__lt_or_isnull: z.string().exactOptional(),
      commited_at__lte: z.string().exactOptional(),
      commited_at__lte_or_isnull: z.string().exactOptional(),
      completed_at__date: z.iso.date().exactOptional(),
      completed_at__date_or_isnull: z.iso.date().exactOptional(),
      completed_at__gt: z.string().exactOptional(),
      completed_at__gt_or_isnull: z.string().exactOptional(),
      completed_at__gte: z.string().exactOptional(),
      completed_at__gte_or_isnull: z.string().exactOptional(),
      completed_at__lt: z.string().exactOptional(),
      completed_at__lt_or_isnull: z.string().exactOptional(),
      completed_at__lte: z.string().exactOptional(),
      completed_at__lte_or_isnull: z.string().exactOptional(),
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
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      failed_at__date: z.iso.date().exactOptional(),
      failed_at__date_or_isnull: z.iso.date().exactOptional(),
      failed_at__gt: z.string().exactOptional(),
      failed_at__gt_or_isnull: z.string().exactOptional(),
      failed_at__gte: z.string().exactOptional(),
      failed_at__gte_or_isnull: z.string().exactOptional(),
      failed_at__lt: z.string().exactOptional(),
      failed_at__lt_or_isnull: z.string().exactOptional(),
      failed_at__lte: z.string().exactOptional(),
      failed_at__lte_or_isnull: z.string().exactOptional(),
      format: z.enum(['json', 'xml']).exactOptional(),
      id: z.string().exactOptional(),
      objective: z.enum(['vehicles', 'transport_time', 'completion_time']).exactOptional(),
      objective__in: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ready_at__date: z.iso.date().exactOptional(),
      ready_at__date_or_isnull: z.iso.date().exactOptional(),
      ready_at__gt: z.string().exactOptional(),
      ready_at__gt_or_isnull: z.string().exactOptional(),
      ready_at__gte: z.string().exactOptional(),
      ready_at__gte_or_isnull: z.string().exactOptional(),
      ready_at__lt: z.string().exactOptional(),
      ready_at__lt_or_isnull: z.string().exactOptional(),
      ready_at__lte: z.string().exactOptional(),
      ready_at__lte_or_isnull: z.string().exactOptional(),
      scheduled_at__date: z.iso.date().exactOptional(),
      scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
      scheduled_at__gt: z.string().exactOptional(),
      scheduled_at__gt_or_isnull: z.string().exactOptional(),
      scheduled_at__gte: z.string().exactOptional(),
      scheduled_at__gte_or_isnull: z.string().exactOptional(),
      scheduled_at__lt: z.string().exactOptional(),
      scheduled_at__lt_or_isnull: z.string().exactOptional(),
      scheduled_at__lte: z.string().exactOptional(),
      scheduled_at__lte_or_isnull: z.string().exactOptional(),
      started_at__date: z.iso.date().exactOptional(),
      started_at__date_or_isnull: z.iso.date().exactOptional(),
      started_at__gt: z.string().exactOptional(),
      started_at__gt_or_isnull: z.string().exactOptional(),
      started_at__gte: z.string().exactOptional(),
      started_at__gte_or_isnull: z.string().exactOptional(),
      started_at__lt: z.string().exactOptional(),
      started_at__lt_or_isnull: z.string().exactOptional(),
      started_at__lte: z.string().exactOptional(),
      started_at__lte_or_isnull: z.string().exactOptional(),
      state: z
        .enum(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed'])
        .exactOptional(),
      state__in: z.string().exactOptional(),
      total_distance__gt: z.string().exactOptional(),
      total_distance__gte: z.string().exactOptional(),
      total_distance__lt: z.string().exactOptional(),
      total_distance__lte: z.string().exactOptional(),
      total_duration__gt: z.string().exactOptional(),
      total_duration__gte: z.string().exactOptional(),
      total_duration__lt: z.string().exactOptional(),
      total_duration__lte: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRouteOptimizations = os
  .route({
    method: 'POST',
    path: '/route_optimizations/',
    tags: ['route_optimizations'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      account: z.url(),
      assignees: z.array(z.url()),
      commit: z.boolean().exactOptional(),
      commited_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().exactOptional(),
      end_location: LocationSchema.nullable().exactOptional(),
      errors: z.string().meta({ readOnly: true }),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      objective: z.xor([ObjectiveEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      ready_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      start_location: LocationSchema.nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: RouteOptimizationSerializerV2StateEnumSchema.meta({ readOnly: true }),
      tasks: z.array(z.url()),
      total_distance: z.int().meta({ readOnly: true }),
      total_duration: z.object({}).meta({ readOnly: true }),
      unassign_not_optimal: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRouteOptimizationsId = os
  .route({ method: 'GET', path: '/route_optimizations/{id}/', tags: ['route_optimizations'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRouteOptimizationsIdCommit = os
  .route({
    method: 'POST',
    path: '/route_optimizations/{id}/commit/',
    tags: ['route_optimizations'],
  })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xml']).exactOptional(),
      account: z.url(),
      assignees: z.array(z.url()),
      commit: z.boolean().exactOptional(),
      commited_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().exactOptional(),
      end_location: LocationSchema.nullable().exactOptional(),
      errors: z.string().meta({ readOnly: true }),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      objective: z.xor([ObjectiveEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      ready_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      start_location: LocationSchema.nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: RouteOptimizationSerializerV2StateEnumSchema.meta({ readOnly: true }),
      tasks: z.array(z.url()),
      total_distance: z.int().meta({ readOnly: true }),
      total_duration: z.object({}).meta({ readOnly: true }),
      unassign_not_optimal: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRouteOptimizationsIdResults = os
  .route({
    method: 'GET',
    path: '/route_optimizations/{id}/results/',
    tags: ['route_optimizations'],
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRouteOptimizationsIdRoutes = os
  .route({
    method: 'GET',
    path: '/route_optimizations/{id}/routes/',
    tags: ['route_optimizations'],
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRouteOptimizationsIdRoutes = os
  .route({
    method: 'POST',
    path: '/route_optimizations/{id}/routes/',
    tags: ['route_optimizations'],
  })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xml']).exactOptional(),
      account: z.url(),
      assignees: z.array(z.url()),
      commit: z.boolean().exactOptional(),
      commited_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().exactOptional(),
      end_location: LocationSchema.nullable().exactOptional(),
      errors: z.string().meta({ readOnly: true }),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      objective: z.xor([ObjectiveEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      ready_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      start_location: LocationSchema.nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: RouteOptimizationSerializerV2StateEnumSchema.meta({ readOnly: true }),
      tasks: z.array(z.url()),
      total_distance: z.int().meta({ readOnly: true }),
      total_duration: z.object({}).meta({ readOnly: true }),
      unassign_not_optimal: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRouteOptimizationsIdSchedule = os
  .route({
    method: 'POST',
    path: '/route_optimizations/{id}/schedule/',
    tags: ['route_optimizations'],
  })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xml']).exactOptional(),
      account: z.url(),
      assignees: z.array(z.url()),
      commit: z.boolean().exactOptional(),
      commited_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().exactOptional(),
      end_location: LocationSchema.nullable().exactOptional(),
      errors: z.string().meta({ readOnly: true }),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      objective: z.xor([ObjectiveEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      ready_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      start_location: LocationSchema.nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: RouteOptimizationSerializerV2StateEnumSchema.meta({ readOnly: true }),
      tasks: z.array(z.url()),
      total_distance: z.int().meta({ readOnly: true }),
      total_duration: z.object({}).meta({ readOnly: true }),
      unassign_not_optimal: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
