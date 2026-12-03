import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EinvoiceSchema } from '../components'

const t = initTRPC.create()

export const einvoicesRouter = t.router({
  getEinvoices: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['HmaT0avT2mtbTL3mR'], deprecated: false })
          .exactOptional(),
        reference_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['einvoice_ref_123'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1243545465'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .literal('updated_at')
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .literal('updated_at')
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
        invoice_id: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        credit_note_id: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  einvoice: EinvoiceSchema.meta({
                    description: 'Resource object representing einvoice',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEinvoicesEinvoiceId: t.procedure
    .input(z.object({ 'einvoice-id': z.string() }))
    .output(
      z
        .object({
          einvoice: EinvoiceSchema.meta({ description: 'Resource object representing einvoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
