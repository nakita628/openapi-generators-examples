import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

const t = initTRPC.create()

export const warninglistsRouter = t.router({
  getWarninglists: t.procedure
    .output(
      z.object({
        Warninglists: z
          .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglists: t.procedure
    .output(
      z.object({
        Warninglists: z
          .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsToggleEnable: t.procedure
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z
          .string()
          .meta({ examples: ['1 warninglist(s) disabled'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWarninglistsViewWarninglistId: t.procedure
    .input(z.object({ warninglistId: WarninglistIdSchema }))
    .output(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsCheckValue: t.procedure
    .input(z.array(z.string().meta({ examples: ['10.128.0.2'] })))
    .output(
      z
        .object({})
        .meta({
          examples: [
            { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsUpdate: t.procedure
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().nullable().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 1 warninglists.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 1 warninglists.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/warninglists/update'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
