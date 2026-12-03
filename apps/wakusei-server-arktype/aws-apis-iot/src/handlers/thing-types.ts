import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateThingTypeResponseSchema,
  DeleteThingTypeResponseSchema,
  DeprecateThingTypeResponseSchema,
  DescribeThingTypeResponseSchema,
  ListThingTypesResponseSchema,
  SearchableAttributesSchema,
  TagSchema,
  ThingTypeDescriptionSchema,
} from '../components'

export const getThingTypesThingTypeName = os
  .route({
    method: 'GET',
    path: '/thing-types/{thingTypeName}',
    description:
      '<p>Gets information about the specified thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingType</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeThingTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingTypesThingTypeName = os
  .route({
    method: 'POST',
    path: '/thing-types/{thingTypeName}',
    description:
      '<p>Creates a new thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThingType</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'thingTypeProperties?': type({
        'thingTypeDescription?': type(ThingTypeDescriptionSchema).and(
          type('unknown').describe('The description of the thing type.'),
        ),
        'searchableAttributes?': type(SearchableAttributesSchema).and(
          type('unknown').describe('A list of searchable thing attribute names.'),
        ),
      }).describe(
        'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the thing type.'),
    }),
  )
  .output(CreateThingTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteThingTypesThingTypeName = os
  .route({
    method: 'DELETE',
    path: '/thing-types/{thingTypeName}',
    description:
      '<p>Deletes the specified thing type. You cannot delete a thing type if it has things associated with it. To delete a thing type, first mark it as deprecated by calling <a>DeprecateThingType</a>, then remove any associated things by calling <a>UpdateThing</a> to change the thing type on any associated thing, and finally use <a>DeleteThingType</a> to delete the thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingType</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteThingTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingTypesThingTypeNameDeprecate = os
  .route({
    method: 'POST',
    path: '/thing-types/{thingTypeName}/deprecate',
    description:
      '<p>Deprecates a thing type. You can not associate new things with deprecated thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeprecateThingType</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'undoDeprecate?': type('boolean').describe(
        'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
      ),
    }),
  )
  .output(DeprecateThingTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingTypes = os
  .route({
    method: 'GET',
    path: '/thing-types',
    description:
      '<p>Lists the existing thing types.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingTypes</a> action.</p>',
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
      'thingTypeName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(ListThingTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
