import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FaxSchema, SendFaxRequestSchema } from '../components'

const t = initTRPC.create()

export const faxesRouter = t.router({
  getFaxes: t.procedure
    .input(
      z.object({
        'filter[created_at][gte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][gt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[direction][eq]': z
          .string()
          .meta({ examples: ['inbound'] })
          .exactOptional(),
        'filter[from][eq]': z
          .string()
          .meta({ examples: ['+13127367276'] })
          .exactOptional(),
        'page[size]': z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        'page[number]': z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FaxSchema).exactOptional(),
        meta: z
          .object({})
          .meta({ examples: [{ page_number: 2, page_size: 1, total_pages: 3, total_results: 3 }] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxes: t.procedure
    .input(SendFaxRequestSchema)
    .output(z.object({ data: FaxSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: FaxSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxesId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFaxesIdActionsRefresh: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z
        .object({
          result: z
            .string()
            .meta({ examples: ['ok'] })
            .exactOptional(),
        })
        .meta({ examples: [{ data: { result: 'ok' } }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
