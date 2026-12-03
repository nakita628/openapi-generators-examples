import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyGroupsRouter = t.router({
  putUserHierarchyGroupsInstanceId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Name: v.pipe(
          v.string(),
          v.description(
            'The name of the user hierarchy group. Must not be more than 100 characters.',
          ),
        ),
        ParentGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    )
    .output(CreateUserHierarchyGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(
      v.object({
        HierarchyGroupId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .output(DescribeUserHierarchyGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(
      v.object({
        HierarchyGroupId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyGroupsInstanceIdHierarchyGroupIdName: t.procedure
    .input(
      v.object({
        HierarchyGroupId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Name: v.pipe(
          v.string(),
          v.description('The name of the hierarchy group. Must not be more than 100 characters.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
