import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotes: t.procedure
    .input(
      v.object({
        'target.id': v.pipe(
          v.string(),
          v.description('ID of the order.'),
          v.metadata({ examples: ['1172452900788-01'] }),
        ),
        perPage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of notes per page. Maximum: 30.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of the page to be retrieved.'),
            v.metadata({ examples: [3] }),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotes: t.procedure
    .input(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Note description. Maximum number of characters: 2000.'),
          v.metadata({ examples: ['Order ID in the marketplace is 786-09.'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Note domain.'),
          v.metadata({ examples: ['oms'] }),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Target ID.'),
                v.metadata({ examples: ['v964735bdev-01'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('Target type.'),
                v.metadata({ examples: ['order'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('Target URL.'),
                v.metadata({
                  examples: [
                    'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                  ],
                }),
              ),
            }),
          ),
          v.description('Target.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotesNoteId: t.procedure
    .input(
      v.object({
        noteId: v.pipe(
          v.string(),
          v.description("Note's ID."),
          v.metadata({ examples: ['654321cba'] }),
        ),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
