import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      thingGroupProperties: z
        .object({
          thingGroupDescription: z
            .intersection(
              ThingGroupDescriptionSchema,
              z.any().meta({ description: 'The thing group description.' }),
            )
            .exactOptional(),
          attributePayload: z
            .intersection(
              AttributePayloadSchema,
              z.any().meta({ description: 'The thing group attributes in JSON format.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Thing group properties.' })
        .exactOptional(),
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({
          description:
            '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        })
        .exactOptional(),
      queryString: z
        .string()
        .min(1)
        .meta({
          description:
            '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
        }),
      queryVersion: z
        .string()
        .meta({
          description:
            '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata which can be used to manage the dynamic thing group.' })
        .exactOptional(),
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
    z.object({
      thingGroupName: z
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
    z.object({
      thingGroupName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
      thingGroupProperties: z
        .object({
          thingGroupDescription: z
            .intersection(
              ThingGroupDescriptionSchema,
              z.any().meta({ description: 'The thing group description.' }),
            )
            .exactOptional(),
          attributePayload: z
            .intersection(
              AttributePayloadSchema,
              z.any().meta({ description: 'The thing group attributes in JSON format.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Thing group properties.' }),
      expectedVersion: z
        .int()
        .meta({ description: 'The expected version of the dynamic thing group to update.' })
        .exactOptional(),
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({
          description:
            '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        })
        .exactOptional(),
      queryString: z
        .string()
        .min(1)
        .meta({ description: 'The dynamic thing group search query string to update.' })
        .exactOptional(),
      queryVersion: z
        .string()
        .meta({
          description:
            '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateDynamicThingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
