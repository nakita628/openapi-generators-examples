import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        allocation_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AllocationResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAllocationsAllocationGid: t.procedure
    .input(
      v.object({
        allocation_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        data: v.optional(AllocationRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: AllocationResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAllocationsAllocationGid: t.procedure
    .input(v.object({ allocation_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAllocations: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          parent: v.string(),
          assignee: v.string(),
          workspace: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
            v.picklist([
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
          ),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: v.array(AllocationResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAllocations: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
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
          ),
          data: v.intersect([
            AllocationRequestSchema,
            v.pipe(
              v.looseObject({}),
              v.check((input) =>
                ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in input),
              ),
            ),
          ]),
        }),
      ),
    )
    .output(v.partial(v.object({ data: AllocationResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
