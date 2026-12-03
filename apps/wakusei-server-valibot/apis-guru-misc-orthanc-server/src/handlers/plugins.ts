import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/plugins',
    tags: ['System'],
    summary: 'List plugins',
    description: 'List all the installed plugins',
  })
  .output(
    v.pipe(
      v.any(),
      v.description('JSON array containing the identifiers of the installed plugins'),
      v.metadata({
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
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsExplorerJs = os
  .route({
    method: 'GET',
    path: '/plugins/explorer.js',
    tags: ['System'],
    summary: 'JavaScript extensions to Orthanc Explorer',
    description:
      'Get the JavaScript extensions that are installed by all the plugins using the `OrthancPluginExtendOrthancExplorer()` function of the plugin SDK. This route is for internal use of Orthanc Explorer.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsId = os
  .route({
    method: 'GET',
    path: '/plugins/{id}',
    tags: ['System'],
    summary: 'Get plugin',
    description: 'Get system information about the plugin whose identifier is provided in the URL',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.any(),
      v.description('JSON object containing information about the plugin'),
      v.metadata({
        examples: [
          {
            Description: 'Implementation of DICOMweb (QIDO-RS, STOW-RS and WADO-RS) and WADO-URI.',
            ExtendsOrthancExplorer: true,
            ID: 'dicom-web',
            RootUri: '../dicom-web/app/client/index.html',
            Version: '1.7',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
