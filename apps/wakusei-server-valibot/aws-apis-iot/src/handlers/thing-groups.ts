import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        thingGroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the group to which you are adding a thing.'),
        ),
        thingGroupArn: v.pipe(
          v.string(),
          v.description('The ARN of the group to which you are adding a thing.'),
        ),
        thingName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the thing to add to a group.'),
        ),
        thingArn: v.pipe(v.string(), v.description('The ARN of the thing to add to a group.')),
        overrideDynamicGroups: v.pipe(
          v.boolean(),
          v.description(
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
          ),
        ),
      }),
    ),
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      parentGroupName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the parent thing group.'),
        ),
      ),
      thingGroupProperties: v.optional(
        v.pipe(
          v.partial(
            v.object({
              thingGroupDescription: v.intersect([
                ThingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The thing group description.')),
              ]),
              attributePayload: v.intersect([
                AttributePayloadSchema,
                v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
              ]),
            }),
          ),
          v.description('Thing group properties.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata which can be used to manage the thing group.'),
        ),
      ),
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      thingGroupProperties: v.pipe(
        v.partial(
          v.object({
            thingGroupDescription: v.intersect([
              ThingGroupDescriptionSchema,
              v.pipe(v.any(), v.description('The thing group description.')),
            ]),
            attributePayload: v.intersect([
              AttributePayloadSchema,
              v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
            ]),
          }),
        ),
        v.description('Thing group properties.'),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
          ),
        ),
      ),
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
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      parentGroup: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      namePrefixFilter: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      recursive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.partial(
      v.object({
        thingGroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The group name.'),
        ),
        thingGroupArn: v.pipe(v.string(), v.description('The group ARN.')),
        thingName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the thing to remove from the group.'),
        ),
        thingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to remove from the group.'),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        thingName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The thing whose group memberships will be updated.'),
        ),
        thingGroupsToAdd: v.pipe(
          v.array(ThingGroupNameSchema),
          v.description('The groups to which the thing will be added.'),
        ),
        thingGroupsToRemove: v.pipe(
          v.array(ThingGroupNameSchema),
          v.description('The groups from which the thing will be removed.'),
        ),
        overrideDynamicGroups: v.pipe(
          v.boolean(),
          v.description(
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
          ),
        ),
      }),
    ),
  )
  .output(UpdateThingGroupsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
