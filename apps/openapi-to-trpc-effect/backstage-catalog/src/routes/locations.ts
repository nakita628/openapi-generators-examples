import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EntitySchema,
  JsonObjectSchema,
  LocationSchema,
  LocationsQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({ data: LocationSchema }))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          onConflict: Schema.optionalKey(Schema.Literals(['refresh', 'reject'])),
          target: Schema.String,
          type: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exists: Schema.optionalKey(Schema.Boolean),
          entities: Schema.Array(EntitySchema),
          location: LocationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationsQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: Schema.String, target: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsByEntityKindNamespaceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
