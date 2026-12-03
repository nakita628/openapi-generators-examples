import { os } from '@orpc/server'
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

export const putBillingGroupsAddThingToBillingGroup = os
  .route({
    method: 'PUT',
    path: '/billing-groups/addThingToBillingGroup',
    description:
      '<p>Adds a thing to a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AddThingToBillingGroup</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupsBillingGroupName = os
  .route({
    method: 'GET',
    path: '/billing-groups/{billingGroupName}',
    description:
      '<p>Returns information about a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeBillingGroup</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroupsBillingGroupName = os
  .route({
    method: 'POST',
    path: '/billing-groups/{billingGroupName}',
    description:
      '<p>Creates a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateBillingGroup</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillingGroupsBillingGroupName = os
  .route({
    method: 'DELETE',
    path: '/billing-groups/{billingGroupName}',
    description:
      '<p>Deletes the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteBillingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billingGroupName: z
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
  .output(DeleteBillingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillingGroupsBillingGroupName = os
  .route({
    method: 'PATCH',
    path: '/billing-groups/{billingGroupName}',
    description:
      '<p>Updates information about the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateBillingGroup</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroups = os
  .route({
    method: 'GET',
    path: '/billing-groups',
    description:
      '<p>Lists the billing groups you have created.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListBillingGroups</a> action.</p>',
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
      namePrefixFilter: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
    }),
  )
  .output(ListBillingGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupsBillingGroupNameThings = os
  .route({
    method: 'GET',
    path: '/billing-groups/{billingGroupName}/things',
    description:
      '<p>Lists the things you have added to the given billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingsInBillingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      billingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListThingsInBillingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingGroupsRemoveThingFromBillingGroup = os
  .route({
    method: 'PUT',
    path: '/billing-groups/removeThingFromBillingGroup',
    description:
      '<p>Removes the given thing from the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RemoveThingFromBillingGroup</a> action.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
