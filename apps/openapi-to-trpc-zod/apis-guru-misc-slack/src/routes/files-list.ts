import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const filesListRouter = t.router({
  getFilesList: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        user: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        ts_from: z.number().exactOptional(),
        ts_to: z.number().exactOptional(),
        types: z.string().exactOptional(),
        count: z.string().exactOptional(),
        page: z.string().exactOptional(),
        show_files_hidden_by_limit: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          files: z
            .array(ObjsFileSchema)
            .min(0)
            .refine((val) => new Set(val).size === val.length),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema,
        })
        .meta({ description: 'Schema for successful response from files.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
