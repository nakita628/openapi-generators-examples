import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      name: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      type: v.pipe(
        v.literal('TOPIC_FILTER'),
        v.description(
          'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
        ),
      ),
      stringValues: v.pipe(
        v.pipe(v.array(DimensionStringValueSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata that can be used to manage the dimension.'),
        ),
      ),
      clientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
        ),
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
    v.object({
      name: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      name: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      stringValues: v.pipe(
        v.pipe(v.array(DimensionStringValueSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
        ),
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
    }),
  )
  .output(ListDimensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
