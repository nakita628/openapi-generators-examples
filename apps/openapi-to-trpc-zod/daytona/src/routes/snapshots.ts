import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateSnapshotSchema,
  PaginatedSnapshotsSchema,
  SnapshotDtoSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .input(
      z.object({
        page: z.number().min(1).default(1).exactOptional(),
        limit: z.number().min(1).max(200).default(100).exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        sort: z
          .enum(['name', 'state', 'lastUsedAt', 'createdAt'])
          .default('lastUsedAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(PaginatedSnapshotsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshots: t.procedure
    .input(CreateSnapshotSchema)
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SnapshotDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSnapshotsIdBuildLogs: t.procedure
    .input(z.object({ id: z.string(), follow: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsIdBuildLogsUrl: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsIdActivate: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsIdDeactivate: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
