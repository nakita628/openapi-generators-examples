import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(v.pipe(v.number(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(200)), 100),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        sort: v.optional(v.picklist(['name', 'state', 'lastUsedAt', 'createdAt']), 'lastUsedAt'),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
    .input(v.object({ id: v.string() }))
    .output(SnapshotDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSnapshotsIdBuildLogs: t.procedure
    .input(v.object({ id: v.string(), follow: v.optional(v.boolean()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsIdBuildLogsUrl: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsIdActivate: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsIdDeactivate: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
