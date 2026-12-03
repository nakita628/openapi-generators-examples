import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const thingGroupsRouter = t.router({
  putThingGroupsAddThingToThingGroup: t.procedure
    .input(
      v.partial(
        v.object({
          thingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the group to which you are adding a thing.'),
          ),
          thingGroupArn: v.pipe(
            v.string(),
            v.description('The ARN of the group to which you are adding a thing.'),
          ),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingGroupsThingGroupName: t.procedure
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
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingGroupsThingGroupName: t.procedure
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DeleteThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchThingGroupsThingGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroups: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          parentGroup: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          namePrefixFilter: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          recursive: v.boolean(),
        }),
      ),
    )
    .output(ListThingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupNameThings: t.procedure
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        recursive: v.optional(v.boolean()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListThingsInThingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsRemoveThingFromThingGroup: t.procedure
    .input(
      v.partial(
        v.object({
          thingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The group name.'),
          ),
          thingGroupArn: v.pipe(v.string(), v.description('The group ARN.')),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsUpdateThingGroupsForThing: t.procedure
    .input(
      v.partial(
        v.object({
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
