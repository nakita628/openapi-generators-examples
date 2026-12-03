import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlatformParentSingleSchema, PlatformSchema, PlatformSingleSchema } from '../components'

const t = initTRPC.create()

export const platformsRouter = t.router({
  getPlatforms: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PlatformSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformsListsParents: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(PlatformParentSingleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PlatformSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
