import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchivesExport: t.procedure
    .input(
      v.partial(
        v.object({
          rules: v.array(v.any()),
          directives: v.array(v.any()),
          techniques: v.array(v.any()),
          groups: v.array(v.any()),
          include: v.array(
            v.picklist(['all (default)', 'none', 'directives', 'techniques', 'groups']),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesImport: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('import'), v.description('The id of the action')),
        data: v.pipe(
          v.partial(v.object({ archiveImported: v.boolean() })),
          v.description('Details about archive import process'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
