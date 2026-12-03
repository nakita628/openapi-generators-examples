import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddThingToBillingGroupResponseSchema,
  BillingGroupDescriptionSchema,
  CreateBillingGroupResponseSchema,
  DeleteBillingGroupResponseSchema,
  DescribeBillingGroupResponseSchema,
  ListBillingGroupsResponseSchema,
  ListThingsInBillingGroupResponseSchema,
  RemoveThingFromBillingGroupResponseSchema,
  TagSchema,
  UpdateBillingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  putBillingGroupsAddThingToBillingGroup: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
          })
          .exactOptional(),
        billingGroupArn: z
          .string()
          .meta({ description: 'The ARN of the billing group.' })
          .exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing to be added to the billing group.' })
          .exactOptional(),
        thingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to be added to the billing group.' })
          .exactOptional(),
      }),
    )
    .output(AddThingToBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupName: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeBillingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupsBillingGroupName: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        billingGroupProperties: z
          .object({
            billingGroupDescription: z
              .intersection(
                BillingGroupDescriptionSchema,
                z.any().meta({ description: 'The description of the billing group.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The properties of a billing group.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the billing group.' })
          .exactOptional(),
      }),
    )
    .output(CreateBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupsBillingGroupName: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z.int().exactOptional(),
      }),
    )
    .output(DeleteBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingGroupsBillingGroupName: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        billingGroupProperties: z
          .object({
            billingGroupDescription: z
              .intersection(
                BillingGroupDescriptionSchema,
                z.any().meta({ description: 'The description of the billing group.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The properties of a billing group.' }),
        expectedVersion: z
          .int()
          .meta({
            description:
              'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        namePrefixFilter: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(ListBillingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupNameThings: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListThingsInBillingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupsRemoveThingFromBillingGroup: t.procedure
    .input(
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the billing group.' })
          .exactOptional(),
        billingGroupArn: z
          .string()
          .meta({ description: 'The ARN of the billing group.' })
          .exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing to be removed from the billing group.' })
          .exactOptional(),
        thingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to be removed from the billing group.' })
          .exactOptional(),
      }),
    )
    .output(RemoveThingFromBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
