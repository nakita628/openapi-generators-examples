import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      thingGroupProperties: v.optional(
        v.pipe(
          v.partial(
            v.object({
              thingGroupDescription: v.intersect([
                ThingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The thing group description.')),
              ]),
              attributePayload: v.intersect([
                AttributePayloadSchema,
                v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
              ]),
            }),
          ),
          v.description('Thing group properties.'),
        ),
      ),
      indexName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          ),
        ),
      ),
      queryString: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
        ),
      ),
      queryVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Metadata which can be used to manage the dynamic thing group.'),
        ),
      ),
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
    v.object({
      thingGroupName: v.pipe(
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
    v.object({
      thingGroupName: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9:_-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      thingGroupProperties: v.pipe(
        v.partial(
          v.object({
            thingGroupDescription: v.intersect([
              ThingGroupDescriptionSchema,
              v.pipe(v.any(), v.description('The thing group description.')),
            ]),
            attributePayload: v.intersect([
              AttributePayloadSchema,
              v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
            ]),
          }),
        ),
        v.description('Thing group properties.'),
      ),
      expectedVersion: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The expected version of the dynamic thing group to update.'),
        ),
      ),
      indexName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          ),
        ),
      ),
      queryString: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The dynamic thing group search query string to update.'),
        ),
      ),
      queryVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          ),
        ),
      ),
    }),
  )
  .output(UpdateDynamicThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
