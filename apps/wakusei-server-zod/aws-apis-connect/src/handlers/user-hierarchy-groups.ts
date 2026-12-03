import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  TagValueSchema,
} from '../components'

export const putUserHierarchyGroupsInstanceId = os
  .route({
    method: 'PUT',
    path: '/user-hierarchy-groups/{InstanceId}',
    description: 'Creates a new user hierarchy group.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserHierarchyGroupsInstanceIdHierarchyGroupId = os
  .route({
    method: 'GET',
    path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    description: 'Describes the specified hierarchy group.',
    successDescription: 'Success',
  })
  .input(z.object({ HierarchyGroupId: z.string(), InstanceId: z.string().min(1).max(100) }))
  .output(DescribeUserHierarchyGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserHierarchyGroupsInstanceIdHierarchyGroupId = os
  .route({
    method: 'DELETE',
    path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    description:
      'Deletes an existing user hierarchy group. It must not be associated with any agents or have any active child groups.',
    successDescription: 'Success',
  })
  .input(z.object({ HierarchyGroupId: z.string(), InstanceId: z.string().min(1).max(100) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserHierarchyGroupsInstanceIdHierarchyGroupIdName = os
  .route({
    method: 'POST',
    path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}/name',
    description: 'Updates the name of the user hierarchy group. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
