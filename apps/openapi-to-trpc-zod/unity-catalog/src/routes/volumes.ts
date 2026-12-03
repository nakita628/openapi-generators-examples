import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  VolumeInfoSchema,
} from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
        max_results: z.int32().max(10000).exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListVolumesResponseContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(CreateVolumeRequestContentSchema)
    .output(VolumeInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesName: t.procedure
    .input(
      z.object({ name: z.string(), include_browse: z.boolean().default(false).exactOptional() }),
    )
    .output(VolumeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVolumesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        owner: z
          .string()
          .meta({ description: 'Username of the new owner. The user must already exist.' })
          .exactOptional(),
        comment: z
          .string()
          .min(1)
          .max(65536)
          .meta({ description: 'The comment attached to the volume' })
          .exactOptional(),
        new_name: z.string().meta({ description: 'New name for the volume.' }).exactOptional(),
      }),
    )
    .output(VolumeInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
