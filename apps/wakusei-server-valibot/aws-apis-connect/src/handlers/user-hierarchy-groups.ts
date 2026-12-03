import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserHierarchyGroupsInstanceIdHierarchyGroupId = os
  .route({
    method: 'GET',
    path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    description: 'Describes the specified hierarchy group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      HierarchyGroupId: v.string(),
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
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
  .input(
    v.object({
      HierarchyGroupId: v.string(),
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserHierarchyGroupsInstanceIdHierarchyGroupIdName = os
  .route({
    method: 'POST',
    path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}/name',
    description: 'Updates the name of the user hierarchy group. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
