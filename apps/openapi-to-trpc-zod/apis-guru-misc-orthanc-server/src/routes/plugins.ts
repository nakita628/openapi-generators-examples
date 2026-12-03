import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .output(
      z
        .any()
        .meta({
          description: 'JSON array containing the identifiers of the installed plugins',
          examples: [
            [
              'explorer.js',
              'authorization',
              'connectivity-checks',
              'dicom-web',
              'gdcm',
              'indexer',
              'mysql-index',
              'mysql-storage',
              'neuro',
              'odbc-index',
              'odbc-storage',
              'postgresql-index',
              'postgresql-storage',
              'serve-folders',
              'stone-rtviewer',
              'stone-webviewer',
              'tcia',
              'transfers',
              'web-viewer',
              'worklists',
              'wsi',
            ],
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsExplorerJs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPluginsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .any()
        .meta({
          description: 'JSON object containing information about the plugin',
          examples: [
            {
              Description:
                'Implementation of DICOMweb (QIDO-RS, STOW-RS and WADO-RS) and WADO-URI.',
              ExtendsOrthancExplorer: true,
              ID: 'dicom-web',
              RootUri: '../dicom-web/app/client/index.html',
              Version: '1.7',
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
