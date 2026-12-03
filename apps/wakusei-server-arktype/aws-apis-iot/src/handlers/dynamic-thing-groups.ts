import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AttributePayloadSchema,
  CreateDynamicThingGroupResponseSchema,
  DeleteDynamicThingGroupResponseSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  UpdateDynamicThingGroupResponseSchema,
} from '../components'

export const postDynamicThingGroupsThingGroupName = os
  .route({
    method: 'POST',
    path: '/dynamic-thing-groups/{thingGroupName}',
    description:
      '<p>Creates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDynamicThingGroup</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'thingGroupProperties?': type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        ),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
        ),
      'queryVersion?': type('string').describe(
        '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the dynamic thing group.'),
    }),
  )
  .output(CreateDynamicThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDynamicThingGroupsThingGroupName = os
  .route({
    method: 'DELETE',
    path: '/dynamic-thing-groups/{thingGroupName}',
    description:
      '<p>Deletes a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDynamicThingGroup</a> action.</p>',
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
  .output(DeleteDynamicThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDynamicThingGroupsThingGroupName = os
  .route({
    method: 'PATCH',
    path: '/dynamic-thing-groups/{thingGroupName}',
    description:
      '<p>Updates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDynamicThingGroup</a> action.</p>',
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
        'The expected version of the dynamic thing group to update.',
      ),
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        ),
      'queryString?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The dynamic thing group search query string to update.'),
      'queryVersion?': type('string').describe(
        '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      ),
    }),
  )
  .output(UpdateDynamicThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
