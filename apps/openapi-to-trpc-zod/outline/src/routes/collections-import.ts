import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileOperationSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const collectionsImportRouter = t.router({
  postCollectionsImport: t.procedure
    .input(
      z.object({
        attachmentId: z
          .uuid()
          .meta({ description: 'Identifier for the attachment that contains the file to import.' }),
        format: z
          .enum(['outline-markdown', 'json'])
          .default('outline-markdown')
          .meta({ description: 'The format of the file being imported.' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
