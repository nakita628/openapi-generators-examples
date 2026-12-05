import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const FoldersRouter = t.router({
  getFolders: t.procedure
    .input(
      v.partial(
        v.object({
          sort: v.pipe(
            v.picklist(['Name', 'Size', 'CreatedDateUTC']),
            v.metadata({ examples: ['CreatedDateUTC DESC'] }),
          ),
        }),
      ),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(FolderSchema)
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderId: t.procedure
    .input(
      v.object({
        FolderId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          FolderId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
          ),
          Name: v.optional(
            v.pipe(
              v.string(),
              v.description('The name of the folder'),
              v.metadata({ examples: ['assets'] }),
            ),
          ),
          FileCount: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of files in the folder'),
              v.metadata({ examples: [5] }),
            ),
          ),
          Email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The email address used to email files to the inbox. Only the inbox will have this element.',
              ),
              v.metadata({ examples: ['foo@bar.com'] }),
            ),
          ),
          IsInbox: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          Id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Xero unique identifier for a folder  Files'),
              v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
            ),
          ),
        }),
        v.check((input) => ['name'].every((key) => Object.hasOwn(input, key))),
      ),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(
      v.object({
        FolderId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
