import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const FoldersRouter = t.router({
  getFolders: t.procedure
    .input(
      z.object({
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUTC'])
          .meta({ examples: ['CreatedDateUTC DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(FolderSchema))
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
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderId: t.procedure
    .input(
      z
        .looseObject({
          FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
          Name: z
            .string()
            .meta({ description: 'The name of the folder', examples: ['assets'] })
            .exactOptional(),
          FileCount: z
            .int()
            .meta({ description: 'The number of files in the folder', examples: [5] })
            .exactOptional(),
          Email: z
            .string()
            .meta({
              description:
                'The email address used to email files to the inbox. Only the inbox will have this element.',
              examples: ['foo@bar.com'],
            })
            .exactOptional(),
          IsInbox: z
            .boolean()
            .meta({
              description:
                'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
              examples: [true],
            })
            .exactOptional(),
          Id: z
            .uuid()
            .meta({
              description: 'Xero unique identifier for a folder  Files',
              examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
            })
            .exactOptional(),
        })
        .refine((val) => ['name'].every((key) => Object.hasOwn(val, key))),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(
      z.object({ FolderId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
