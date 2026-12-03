import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  IpAllowListSchema,
  IpAllowListUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const ipAllowListsRouter = t.router({
  getIpAllowLists: t.procedure
    .output(z.object({ ip_allow_lists: z.array(IpAllowListSchema).max(1) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpAllowLists: t.procedure
    .input(z.object({ ip_allow_list: IpAllowListSchema }))
    .output(z.object({ ip_allow_list: IpAllowListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpAllowListsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ip_allow_list: IpAllowListSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpAllowListsId: t.procedure
    .input(z.object({ id: z.string(), ip_allow_list: IpAllowListUpdateSchema }))
    .output(z.object({ ip_allow_list: IpAllowListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpAllowListsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIpAllowListsIdAuditRecords: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
