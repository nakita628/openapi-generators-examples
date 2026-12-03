import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  VolumeInfoSchema,
} from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(10000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(v.boolean(), false),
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
    .input(v.object({ name: v.string(), include_browse: v.optional(v.boolean(), false) }))
    .output(VolumeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVolumesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The comment attached to the volume'),
          ),
        ),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the volume.'))),
      }),
    )
    .output(VolumeInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
