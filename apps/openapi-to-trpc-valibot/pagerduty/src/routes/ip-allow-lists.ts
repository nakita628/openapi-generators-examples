import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AuditRecordResponseSchemaSchema,
  IpAllowListSchema,
  IpAllowListUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const ipAllowListsRouter = t.router({
  getIpAllowLists: t.procedure
    .output(v.object({ ip_allow_lists: v.pipe(v.array(IpAllowListSchema), v.maxLength(1)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpAllowLists: t.procedure
    .input(v.object({ ip_allow_list: IpAllowListSchema }))
    .output(v.object({ ip_allow_list: IpAllowListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpAllowListsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ip_allow_list: IpAllowListSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpAllowListsId: t.procedure
    .input(v.object({ id: v.string(), ip_allow_list: IpAllowListUpdateSchema }))
    .output(v.object({ ip_allow_list: IpAllowListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpAllowListsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIpAllowListsIdAuditRecords: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
