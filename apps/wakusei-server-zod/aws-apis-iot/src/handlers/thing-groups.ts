import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddThingToThingGroupResponseSchema,
  AttributePayloadSchema,
  CreateThingGroupResponseSchema,
  DeleteThingGroupResponseSchema,
  DescribeThingGroupResponseSchema,
  ListThingGroupsResponseSchema,
  ListThingsInThingGroupResponseSchema,
  RemoveThingFromThingGroupResponseSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  ThingGroupNameSchema,
  UpdateThingGroupResponseSchema,
  UpdateThingGroupsForThingResponseSchema,
} from '../components'

export const putThingGroupsAddThingToThingGroup = os
  .route({
    method: 'PUT',
    path: '/thing-groups/addThingToThingGroup',
    description:
      '<p>Adds a thing to a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AddThingToThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the group to which you are adding a thing.' })
        .exactOptional(),
      thingGroupArn: z
        .string()
        .meta({ description: 'The ARN of the group to which you are adding a thing.' })
        .exactOptional(),
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the thing to add to a group.' })
        .exactOptional(),
      thingArn: z
        .string()
        .meta({ description: 'The ARN of the thing to add to a group.' })
        .exactOptional(),
      overrideDynamicGroups: z
        .boolean()
        .meta({
          description:
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        })
        .exactOptional(),
    }),
  )
  .output(AddThingToThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingGroupsThingGroupName = os
  .route({
    method: 'GET',
    path: '/thing-groups/{thingGroupName}',
    description:
      '<p>Describe a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
    }),
  )
  .output(DescribeThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingGroupsThingGroupName = os
  .route({
    method: 'POST',
    path: '/thing-groups/{thingGroupName}',
    description:
      '<p>Create a thing group.</p> <note> <p>This is a control plane operation. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-authorization.html">Authorization</a> for information about authorizing control plane actions.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      parentGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the parent thing group.' })
        .exactOptional(),
      thingGroupProperties: z
        .object({
          thingGroupDescription: z
            .intersection(
              ThingGroupDescriptionSchema,
              z.any().meta({ description: 'The thing group description.' }),
            )
            .exactOptional(),
          attributePayload: z
            .intersection(
              AttributePayloadSchema,
              z.any().meta({ description: 'The thing group attributes in JSON format.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Thing group properties.' })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata which can be used to manage the thing group.' })
        .exactOptional(),
    }),
  )
  .output(CreateThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThingGroupsThingGroupName = os
  .route({
    method: 'DELETE',
    path: '/thing-groups/{thingGroupName}',
    description:
      '<p>Deletes a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      expectedVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DeleteThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchThingGroupsThingGroupName = os
  .route({
    method: 'PATCH',
    path: '/thing-groups/{thingGroupName}',
    description:
      '<p>Update a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      thingGroupProperties: z
        .object({
          thingGroupDescription: z
            .intersection(
              ThingGroupDescriptionSchema,
              z.any().meta({ description: 'The thing group description.' }),
            )
            .exactOptional(),
          attributePayload: z
            .intersection(
              AttributePayloadSchema,
              z.any().meta({ description: 'The thing group attributes in JSON format.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Thing group properties.' }),
      expectedVersion: z
        .int()
        .meta({
          description:
            'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingGroups = os
  .route({
    method: 'GET',
    path: '/thing-groups',
    description:
      '<p>List the thing groups in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingGroups</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      parentGroup: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      namePrefixFilter: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      recursive: z.stringbool().exactOptional(),
    }),
  )
  .output(ListThingGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingGroupsThingGroupNameThings = os
  .route({
    method: 'GET',
    path: '/thing-groups/{thingGroupName}/things',
    description:
      '<p>Lists the things in the specified group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingsInThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      recursive: z.stringbool().exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListThingsInThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putThingGroupsRemoveThingFromThingGroup = os
  .route({
    method: 'PUT',
    path: '/thing-groups/removeThingFromThingGroup',
    description:
      '<p>Remove the specified thing from the specified group.</p> <p>You must specify either a <code>thingGroupArn</code> or a <code>thingGroupName</code> to identify the thing group and either a <code>thingArn</code> or a <code>thingName</code> to identify the thing to remove from the thing group. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RemoveThingFromThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The group name.' })
        .exactOptional(),
      thingGroupArn: z.string().meta({ description: 'The group ARN.' }).exactOptional(),
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the thing to remove from the group.' })
        .exactOptional(),
      thingArn: z
        .string()
        .meta({ description: 'The ARN of the thing to remove from the group.' })
        .exactOptional(),
    }),
  )
  .output(RemoveThingFromThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putThingGroupsUpdateThingGroupsForThing = os
  .route({
    method: 'PUT',
    path: '/thing-groups/updateThingGroupsForThing',
    description:
      '<p>Updates the groups to which the thing belongs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingGroupsForThing</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The thing whose group memberships will be updated.' })
        .exactOptional(),
      thingGroupsToAdd: z
        .array(ThingGroupNameSchema)
        .meta({ description: 'The groups to which the thing will be added.' })
        .exactOptional(),
      thingGroupsToRemove: z
        .array(ThingGroupNameSchema)
        .meta({ description: 'The groups from which the thing will be removed.' })
        .exactOptional(),
      overrideDynamicGroups: z
        .boolean()
        .meta({
          description:
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateThingGroupsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
