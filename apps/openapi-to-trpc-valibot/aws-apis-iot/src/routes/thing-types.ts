import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const thingTypesRouter = t.router({
  getThingTypesThingTypeName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingTypesThingTypeName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeNameDeprecate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingTypes: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          thingTypeName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    )
    .output(ListThingTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
