import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceRequestSchema,
  BlueprintInstanceSchema,
  PaginatedBlueprintInstanceListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const managedRouter = t.router({
  getManagedBlueprints: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        path: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedBlueprintInstanceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprints: t.procedure
    .input(BlueprintInstanceRequestSchema)
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsInstanceUuid: t.procedure
    .input(z.object({ instance_uuid: z.uuid() }))
    .output(BlueprintInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagedBlueprintsInstanceUuid: t.procedure
    .input(
      z.object({
        instance_uuid: z.uuid(),
        name: z.string().min(1),
        path: z.string().default('').exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
        content: z.string().exactOptional(),
      }),
    )
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagedBlueprintsInstanceUuid: t.procedure
    .input(z.object({ instance_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagedBlueprintsInstanceUuid: t.procedure
    .input(
      z.object({
        instance_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        path: z.string().default('').exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
        content: z.string().exactOptional(),
      }),
    )
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagedBlueprintsInstanceUuidApply: t.procedure
    .input(z.object({ instance_uuid: z.uuid() }))
    .output(BlueprintInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsInstanceUuidUsedBy: t.procedure
    .input(z.object({ instance_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedBlueprintsAvailable: t.procedure.output(z.array(BlueprintFileSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postManagedBlueprintsImport: t.procedure.output(BlueprintImportResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postManagedBlueprintsValidate: t.procedure.output(BlueprintImportResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
