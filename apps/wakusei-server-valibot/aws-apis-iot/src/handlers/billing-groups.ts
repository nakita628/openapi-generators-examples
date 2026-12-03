import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        billingGroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
          ),
        ),
        billingGroupArn: v.pipe(v.string(), v.description('The ARN of the billing group.')),
        thingName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the thing to be added to the billing group.'),
        ),
        thingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to be added to the billing group.'),
        ),
      }),
    ),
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
    v.object({
      billingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      billingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      billingGroupProperties: v.optional(
        v.pipe(
          v.partial(
            v.object({
              billingGroupDescription: v.intersect([
                BillingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The description of the billing group.')),
              ]),
            }),
          ),
          v.description('The properties of a billing group.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata which can be used to manage the billing group.'),
        ),
      ),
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
    v.object({
      billingGroupName: v.pipe(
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
    v.object({
      billingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      billingGroupProperties: v.pipe(
        v.partial(
          v.object({
            billingGroupDescription: v.intersect([
              BillingGroupDescriptionSchema,
              v.pipe(v.any(), v.description('The description of the billing group.')),
            ]),
          }),
        ),
        v.description('The properties of a billing group.'),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
          ),
        ),
      ),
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
      namePrefixFilter: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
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
    v.object({
      billingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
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
    v.partial(
      v.object({
        billingGroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the billing group.'),
        ),
        billingGroupArn: v.pipe(v.string(), v.description('The ARN of the billing group.')),
        thingName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the thing to be removed from the billing group.'),
        ),
        thingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to be removed from the billing group.'),
        ),
      }),
    ),
  )
  .output(RemoveThingFromBillingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
