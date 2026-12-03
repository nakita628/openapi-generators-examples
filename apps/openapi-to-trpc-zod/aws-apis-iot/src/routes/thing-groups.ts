import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const thingGroupsRouter = t.router({
  putThingGroupsAddThingToThingGroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingGroupsThingGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingGroupsThingGroupName: t.procedure
    .input(
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z.int().exactOptional(),
      }),
    )
    .output(DeleteThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchThingGroupsThingGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroups: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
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
        recursive: z.boolean().exactOptional(),
      }),
    )
    .output(ListThingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingGroupsThingGroupNameThings: t.procedure
    .input(
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        recursive: z.boolean().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListThingsInThingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsRemoveThingFromThingGroup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThingGroupsUpdateThingGroupsForThing: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
