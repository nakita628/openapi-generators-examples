import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      thingTypeName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      thingTypeName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      thingTypeProperties: v.optional(
        v.pipe(
          v.partial(
            v.object({
              thingTypeDescription: v.intersect([
                ThingTypeDescriptionSchema,
                v.pipe(v.any(), v.description('The description of the thing type.')),
              ]),
              searchableAttributes: v.intersect([
                SearchableAttributesSchema,
                v.pipe(v.any(), v.description('A list of searchable thing attribute names.')),
              ]),
            }),
          ),
          v.description(
            'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata which can be used to manage the thing type.'),
        ),
      ),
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
    v.object({
      thingTypeName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      thingTypeName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      undoDeprecate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
          ),
        ),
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
      thingTypeName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
    }),
  )
  .output(ListThingTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
