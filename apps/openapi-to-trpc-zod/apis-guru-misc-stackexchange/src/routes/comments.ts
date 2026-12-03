import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getComments: t.procedure
    .input(
      z.object({
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsIds: t.procedure
    .input(
      z.object({
        ids: z.string(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommentsIdDelete: t.procedure
    .input(
      z.object({
        id: z.int(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        preview: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommentsIdEdit: t.procedure
    .input(
      z.object({
        id: z.int(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        body: z.string().exactOptional(),
        preview: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
