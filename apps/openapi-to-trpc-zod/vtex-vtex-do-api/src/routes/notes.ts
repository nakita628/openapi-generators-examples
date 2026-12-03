import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotes: t.procedure
    .input(
      z.object({
        'target.id': z
          .string()
          .meta({ description: 'ID of the order.', examples: ['1172452900788-01'] }),
        perPage: z
          .int()
          .meta({ description: 'Number of notes per page. Maximum: 30.', examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ description: 'Number of the page to be retrieved.', examples: [3] })
          .exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotes: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .meta({
            description: 'Note description. Maximum number of characters: 2000.',
            examples: ['Order ID in the marketplace is 786-09.'],
          }),
        domain: z.string().meta({ description: 'Note domain.', examples: ['oms'] }),
        target: z
          .object({
            id: z
              .string()
              .meta({ description: 'Target ID.', examples: ['v964735bdev-01'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Target type.', examples: ['order'] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'Target URL.',
                examples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'Target.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotesNoteId: t.procedure
    .input(
      z.object({
        noteId: z.string().meta({ description: "Note's ID.", examples: ['654321cba'] }),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
