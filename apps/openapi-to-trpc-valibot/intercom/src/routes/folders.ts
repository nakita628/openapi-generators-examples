import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedFolderObjectSchema, FolderSchema, PagesLinkSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
          parent_folder_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
          data: v.pipe(
            v.array(FolderSchema),
            v.description(
              'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of folders'),
            v.metadata({ examples: [2] }),
          ),
          pages: PagesLinkSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      v.object({
        folder: v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the folder'),
            v.metadata({ examples: ['Product Documentation'] }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of the folder'),
              v.metadata({ examples: ['Internal product documentation'] }),
            ),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji for the folder'),
              v.metadata({ examples: ['📚'] }),
            ),
          ),
          parent_folder_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The ID of the parent folder'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        folder: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the folder'),
              v.metadata({ examples: ['Updated Product Documentation'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the folder'),
              v.metadata({ examples: ['Updated internal product documentation'] }),
            ),
            emoji: v.pipe(
              v.string(),
              v.description('An emoji for the folder'),
              v.metadata({ examples: ['📖'] }),
            ),
            parent_folder_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
              ),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DeletedFolderObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
