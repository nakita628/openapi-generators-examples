import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EntitySchema,
  JsonObjectSchema,
  LocationSchema,
  LocationsQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure.output(v.array(v.object({ data: LocationSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLocations: t.procedure
    .input(
      v.object({
        dryRun: v.optional(v.string()),
        onConflict: v.optional(v.picklist(['refresh', 'reject'])),
        target: v.string(),
        type: v.string(),
      }),
    )
    .output(
      v.object({
        exists: v.optional(v.boolean()),
        entities: v.array(EntitySchema),
        location: LocationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsByQuery: t.procedure
    .input(v.partial(v.object({ cursor: v.string(), limit: v.number(), query: JsonObjectSchema })))
    .output(LocationsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsId: t.procedure
    .input(v.object({ id: v.string(), type: v.string(), target: v.string() }))
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocationsByEntityKindNamespaceName: t.procedure
    .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
