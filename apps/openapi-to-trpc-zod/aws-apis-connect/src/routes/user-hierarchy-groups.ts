import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyGroupsRouter = t.router({
  putUserHierarchyGroupsInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .meta({
            description:
              'The name of the user hierarchy group. Must not be more than 100 characters.',
          }),
        ParentGroupId: z
          .string()
          .meta({
            description:
              'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserHierarchyGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(z.object({ HierarchyGroupId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .output(DescribeUserHierarchyGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserHierarchyGroupsInstanceIdHierarchyGroupId: t.procedure
    .input(z.object({ HierarchyGroupId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyGroupsInstanceIdHierarchyGroupIdName: t.procedure
    .input(
      z.object({
        HierarchyGroupId: z.string(),
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .meta({
            description: 'The name of the hierarchy group. Must not be more than 100 characters.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
