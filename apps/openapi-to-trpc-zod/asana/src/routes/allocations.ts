import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllocationRequestSchema,
  AllocationResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const allocationsRouter = t.router({
  getAllocationsAllocationGid: t.procedure
    .input(
      z.object({
        allocation_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'assignee',
              'assignee.name',
              'created_by',
              'created_by.name',
              'effort',
              'effort.type',
              'effort.value',
              'end_date',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'resource_subtype',
              'start_date',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AllocationResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAllocationsAllocationGid: t.procedure
    .input(
      z.object({
        allocation_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'assignee',
              'assignee.name',
              'created_by',
              'created_by.name',
              'effort',
              'effort.type',
              'effort.value',
              'end_date',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'resource_subtype',
              'start_date',
            ]),
          )
          .exactOptional(),
        data: AllocationRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: AllocationResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllocationsAllocationGid: t.procedure
    .input(z.object({ allocation_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllocations: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        parent: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'assignee',
              'assignee.name',
              'created_by',
              'created_by.name',
              'effort',
              'effort.type',
              'effort.value',
              'end_date',
              'offset',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'path',
              'resource_subtype',
              'start_date',
              'uri',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AllocationResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllocations: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'assignee',
              'assignee.name',
              'created_by',
              'created_by.name',
              'effort',
              'effort.type',
              'effort.value',
              'end_date',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'resource_subtype',
              'start_date',
            ]),
          )
          .exactOptional(),
        data: z
          .intersection(
            AllocationRequestSchema,
            z
              .looseObject({})
              .refine((val) =>
                ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in val),
              ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AllocationResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
