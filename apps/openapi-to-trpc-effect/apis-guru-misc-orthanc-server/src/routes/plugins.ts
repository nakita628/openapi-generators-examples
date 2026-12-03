import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON array containing the identifiers of the installed plugins',
          jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsExplorerJs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPluginsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'JSON object containing information about the plugin',
          jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
