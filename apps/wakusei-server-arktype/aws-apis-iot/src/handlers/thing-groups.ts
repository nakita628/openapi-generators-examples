import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'thingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the group to which you are adding a thing.'),
      'thingGroupArn?': type('string').describe(
        'The ARN of the group to which you are adding a thing.',
      ),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to add to a group.'),
      'thingArn?': type('string').describe('The ARN of the thing to add to a group.'),
      'overrideDynamicGroups?': type('boolean').describe(
        'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      ),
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
    type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'parentGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the parent thing group.'),
      'thingGroupProperties?': type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the thing group.'),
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
    type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      thingGroupProperties: type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'parentGroup?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'namePrefixFilter?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      'thingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The group name.'),
      'thingGroupArn?': type('string').describe('The group ARN.'),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to remove from the group.'),
      'thingArn?': type('string').describe('The ARN of the thing to remove from the group.'),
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
    type({
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The thing whose group memberships will be updated.'),
      'thingGroupsToAdd?': type(ThingGroupNameSchema)
        .array()
        .describe('The groups to which the thing will be added.'),
      'thingGroupsToRemove?': type(ThingGroupNameSchema)
        .array()
        .describe('The groups from which the thing will be removed.'),
      'overrideDynamicGroups?': type('boolean').describe(
        'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      ),
    }),
  )
  .output(UpdateThingGroupsForThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
