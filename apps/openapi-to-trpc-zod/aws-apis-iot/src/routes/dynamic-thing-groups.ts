import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttributePayloadSchema,
  CreateDynamicThingGroupResponseSchema,
  DeleteDynamicThingGroupResponseSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  UpdateDynamicThingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dynamicThingGroupsRouter = t.router({
  postDynamicThingGroupsThingGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDynamicThingGroupsThingGroupName: t.procedure
    .input(
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z.int().exactOptional(),
      }),
    )
    .output(DeleteDynamicThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDynamicThingGroupsThingGroupName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
