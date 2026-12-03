import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsFileSchema, ObjsPagingSchema } from '../components'

export const getFilesList = os
  .route({
    method: 'GET',
    path: '/files.list',
    tags: ['files'],
    description: 'List for a team, in a channel, or from a user with applied filters.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      user: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      ts_from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      ts_to: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      types: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      show_files_hidden_by_limit: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
