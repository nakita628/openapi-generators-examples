import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EntitySchema,
  JsonObjectSchema,
  LocationSchema,
  LocationsQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure.output(z.array(z.object({ data: LocationSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLocations: t.procedure
    .input(
      z.object({
        dryRun: z.string().exactOptional(),
        onConflict: z.enum(['refresh', 'reject']).exactOptional(),
        target: z.string(),
        type: z.string(),
      }),
    )
    .output(
      z.object({
        exists: z.boolean().exactOptional(),
        entities: z.array(EntitySchema),
        location: LocationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsByQuery: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    )
    .output(LocationsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsId: t.procedure
    .input(z.object({ id: z.string(), type: z.string(), target: z.string() }))
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocationsByEntityKindNamespaceName: t.procedure
    .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
    .output(LocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
