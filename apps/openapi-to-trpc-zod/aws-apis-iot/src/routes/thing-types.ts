import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const thingTypesRouter = t.router({
  getThingTypesThingTypeName: t.procedure
    .input(
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeThingTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeName: t.procedure
    .input(
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingTypeProperties: z
          .object({
            thingTypeDescription: z
              .intersection(
                ThingTypeDescriptionSchema,
                z.any().meta({ description: 'The description of the thing type.' }),
              )
              .exactOptional(),
            searchableAttributes: z
              .intersection(
                SearchableAttributesSchema,
                z.any().meta({ description: 'A list of searchable thing attribute names.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the thing type.' })
          .exactOptional(),
      }),
    )
    .output(CreateThingTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingTypesThingTypeName: t.procedure
    .input(
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteThingTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeNameDeprecate: t.procedure
    .input(
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        undoDeprecate: z
          .boolean()
          .meta({
            description:
              'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
          })
          .exactOptional(),
      }),
    )
    .output(DeprecateThingTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingTypes: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(ListThingTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
