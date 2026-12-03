import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  NextPageSchema,
  OooEntryBaseSchema,
  OooEntryCreateRequestSchema,
  OooEntryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oooEntriesRouter = t.router({
  getOooEntriesOooEntryGid: t.procedure
    .input(
      v.object({
        ooo_entry_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OooEntryResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOooEntriesOooEntryGid: t.procedure
    .input(
      v.object({
        ooo_entry_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          ),
        ),
        data: v.optional(OooEntryBaseSchema),
      }),
    )
    .output(v.partial(v.object({ data: OooEntryResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOooEntriesOooEntryGid: t.procedure
    .input(v.object({ ooo_entry_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOooEntries: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        user: v.string(),
        workspace: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'offset',
              'path',
              'start_date',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(OooEntryResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOooEntries: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          ),
          data: v.intersect([
            OooEntryCreateRequestSchema,
            v.pipe(
              v.looseObject({}),
              v.check((input) =>
                ['user', 'workspace', 'start_date', 'end_date'].every((key) => key in input),
              ),
            ),
          ]),
        }),
      ),
    )
    .output(v.partial(v.object({ data: OooEntryResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
