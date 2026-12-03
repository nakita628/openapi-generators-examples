import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDimensionResponseSchema,
  DeleteDimensionResponseSchema,
  DescribeDimensionResponseSchema,
  DimensionStringValueSchema,
  ListDimensionsResponseSchema,
  TagSchema,
  UpdateDimensionResponseSchema,
} from '../components'

export const getDimensionsName = os
  .route({
    method: 'GET',
    path: '/dimensions/{name}',
    description:
      '<p>Provides details about a dimension that is defined in your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDimension</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeDimensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDimensionsName = os
  .route({
    method: 'POST',
    path: '/dimensions/{name}',
    description:
      '<p>Create a dimension that you can use to limit the scope of a metric used in a security profile for IoT Device Defender. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric only to MQTT topics whose name match the pattern specified in the dimension.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDimension</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      type: type("'TOPIC_FILTER'").describe(
        'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
      ),
      stringValues: type(type(DimensionStringValueSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the dimension.'),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
        ),
    }),
  )
  .output(CreateDimensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDimensionsName = os
  .route({
    method: 'DELETE',
    path: '/dimensions/{name}',
    description:
      '<p>Removes the specified dimension from your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDimension</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteDimensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDimensionsName = os
  .route({
    method: 'PATCH',
    path: '/dimensions/{name}',
    description:
      '<p>Updates the definition for a dimension. You cannot change the type of a dimension after it is created (you can delete it and recreate it).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDimension</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      stringValues: type(type(DimensionStringValueSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
        ),
    }),
  )
  .output(UpdateDimensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDimensions = os
  .route({
    method: 'GET',
    path: '/dimensions',
    description:
      '<p>List the set of dimensions that are defined for your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDimensions</a> action.</p>',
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
    }),
  )
  .output(ListDimensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
