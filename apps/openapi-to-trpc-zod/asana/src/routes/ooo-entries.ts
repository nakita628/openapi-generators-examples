import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ooo_entry_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OooEntryResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOooEntriesOooEntryGid: t.procedure
    .input(
      z.object({
        ooo_entry_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          )
          .exactOptional(),
        data: OooEntryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: OooEntryResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOooEntriesOooEntryGid: t.procedure
    .input(z.object({ ooo_entry_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOooEntries: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        user: z.string(),
        workspace: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(OooEntryResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOooEntries: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'created_by',
              'created_by.name',
              'end_date',
              'start_date',
              'user',
              'user.name',
            ]),
          )
          .exactOptional(),
        data: z
          .intersection(
            OooEntryCreateRequestSchema,
            z
              .looseObject({})
              .refine((val) =>
                ['user', 'workspace', 'start_date', 'end_date'].every((key) => key in val),
              ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OooEntryResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
