import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'billingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
        ),
      'billingGroupArn?': type('string').describe('The ARN of the billing group.'),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to be added to the billing group.'),
      'thingArn?': type('string').describe(
        'The ARN of the thing to be added to the billing group.',
      ),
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
    type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'billingGroupProperties?': type({
        'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
          type('unknown').describe('The description of the billing group.'),
        ),
      }).describe('The properties of a billing group.'),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the billing group.'),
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
    type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      billingGroupProperties: type({
        'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
          type('unknown').describe('The description of the billing group.'),
        ),
      }).describe('The properties of a billing group.'),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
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
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'namePrefixFilter?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      'billingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the billing group.'),
      'billingGroupArn?': type('string').describe('The ARN of the billing group.'),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to be removed from the billing group.'),
      'thingArn?': type('string').describe(
        'The ARN of the thing to be removed from the billing group.',
      ),
    }),
  )
  .output(RemoveThingFromBillingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
